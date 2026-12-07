"use client";
import {useEffect,useMemo,useState} from "react";
import {reviewItems,lanyItems} from "../../lib/owner-review.mjs";
const CARTILLA="https://cartilla-de-gretel-psi.vercel.app",LANY="https://lany-books-web-delta.vercel.app";
type Item={id:string;group:string;name:string;route:string;note:string};
type Branch={name:string;sha:string;protected:boolean;status:string;pr:{number:number;title:string;url:string;draft:boolean}|null};
type Snapshot={branches:Branch[];fetchedAt:string;stale:boolean;main:{sha:string};error?:string};
type Decision="Approve"|"Improve"|"Reject";
type RecordEntry={decision:Decision;note:string;at:string;source:string};
const lanes=[["Curriculum",1324],["Audio & interactions",1325],["Games & motion",1326],["Artwork",1327],["Reliability",1328],["Tutor",1073]] as const;
const color={Approve:"#147d5d",Improve:"#a06a1a",Reject:"#ac3c49"};
export default function OwnerReview(){
 const [project,setProject]=useState<"cartilla"|"lany">("cartilla");
 const [mode,setMode]=useState<"features"|"branches"|"approvals">("features");
 const [group,setGroup]=useState("");
 const [refreshKey,setRefreshKey]=useState(0);
 const [q,setQ]=useState("");
 const [itemId,setItemId]=useState("");
 const [branchName,setBranchName]=useState("");
 const [decisions,setDecisions]=useState<Record<string,RecordEntry>>({});
 const [notes,setNotes]=useState<Record<string,string>>({});
 const [loaded,setLoaded]=useState(false);
 const [snapshot,setSnapshot]=useState<Snapshot|null>(null);
 const [error,setError]=useState("");
 const [busy,setBusy]=useState(false);
 const [comparisons,setComparisons]=useState<Record<string,{status:string;ahead_by:number;behind_by:number;sha:string;mainSha:string}>>({});
 const repo=project==="cartilla"?"cartilla-de-gretel":"lany-books-web";
 const root=project==="cartilla"?CARTILLA:LANY;
 const items=useMemo<Item[]>(()=>project==="lany"?lanyItems():reviewItems(),[project]);
 const categories=project==="cartilla"?[
 {id:"games",name:"Games",description:"Cow, Chano, Mariposas, Piano Hablador",groups:["Games","Other registered games"]},
 {id:"workbook",name:"Workbook",description:"88 pages, pencil and page turning",groups:["Workbook","Lessons","Workbook pages"]},
 {id:"flipchart",name:"Teacher Flip Chart",description:"62 sheets and teacher controls",groups:["Flip Chart","Flip Chart sheets"]},
 {id:"art",name:"Artwork & movement",description:"Compare pictures and animations",groups:[]},
 {id:"tutor",name:"Gretel Tutor",description:"Voice, movement and teaching",groups:["Tutor"]},
 {id:"audio",name:"Audio",description:"Listen to recordings and sounds",groups:[]}
 ]:[{id:"website",name:"Website",description:"Branding, products, orders and mobile",groups:["LANY Books"]}];
 const category=categories.find(c=>c.id===group);
 const visible=items.filter(i=>(q.trim()||category?.groups.includes(i.group))&&i.name.toLowerCase().includes(q.trim().toLowerCase()));
 const source=project==="cartilla"?"Published Cartilla — owner observation; verify version before release":"Published LANY — owner observation; verify version before release";
 useEffect(()=>{try{const saved=localStorage.getItem("nbo-owner-review-v1");if(saved)setDecisions(JSON.parse(saved))}catch{}setLoaded(true)},[]);
 useEffect(()=>{if(loaded)try{localStorage.setItem("nbo-owner-review-v1",JSON.stringify(decisions))}catch{}},[decisions,loaded]);
 useEffect(()=>{if(mode!=="branches")return;const abort=new AbortController();setSnapshot(null);setComparisons({});setError("");setBusy(true);fetch("/api/review-branches?repo="+repo,{signal:abort.signal,cache:"no-store"}).then(async r=>{const d=await r.json();if(!r.ok)throw Error(d.error||"Could not load branches");if(!abort.signal.aborted)setSnapshot(d)}).catch(e=>{if(!abort.signal.aborted)setError(String(e.message))}).finally(()=>{if(!abort.signal.aborted)setBusy(false)});return()=>abort.abort()},[mode,repo,refreshKey]);
 async function compare(b:Branch){
  setError("");
  try{const r=await fetch("/api/review-branches?repo="+repo+"&branch="+encodeURIComponent(b.name),{cache:"no-store"});const d=await r.json();if(!r.ok||d.stale||d.sha!==b.sha||d.mainSha!==snapshot?.main.sha)throw Error(d.error||"Branch changed; refresh required");setComparisons(old=>({...old,[repo+":"+b.sha]:d}))}catch(e){setError(e instanceof Error?e.message:"Comparison unavailable")}
 }
 function decide(item:Item,decision:Decision){const key=project+":"+item.id;setDecisions(old=>({...old,[key]:{decision,note:notes[key]??old[key]?.note??"",at:new Date().toISOString(),source}}))}
 function download(){const url=URL.createObjectURL(new Blob([JSON.stringify(decisions,null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download="owner-review-decisions.json";a.click();URL.revokeObjectURL(url)}
 const count=items.filter(i=>decisions[project+":"+i.id]).length;
 const active=visible.find(i=>i.id===itemId);
 const filteredBranches=(snapshot?.branches??[]).filter(b=>(b.name+" "+(b.pr?.title??"")).toLowerCase().includes(q.toLowerCase()));
 const selectedBranch=filteredBranches.find(b=>b.name===branchName)??filteredBranches[0];
 const selectedComparison=selectedBranch?comparisons[repo+":"+selectedBranch.sha]:undefined;
 const activeKey=active?project+":"+active.id:"";
 const activeDecision=decisions[activeKey];
 const marked=items.filter(i=>decisions[project+":"+i.id]);
 const move=(direction:number)=>{const index=visible.findIndex(i=>i.id===active?.id);const next=visible[index+direction];if(next)setItemId(next.id)};

 return <main className="owner-review">
 <style>{`
 .owner-review{--ink:#182f35;--muted:#526b66;--line:#dce5e1;--accent:#164a46;background:#f4f7f5;color:var(--ink);min-height:100dvh;padding:clamp(20px,4vw,44px);font-family:system-ui,-apple-system,BlinkMacSystemFont,sans-serif}
 .owner-review *{box-sizing:border-box}.or-wrap{max-width:1080px;margin:0 auto}.owner-review h1{font-size:clamp(28px,4vw,38px);line-height:1.12;letter-spacing:-.04em;margin:12px 0 18px}.owner-review h2{font-size:24px;letter-spacing:-.025em;margin:0 0 10px}.owner-review h3{font-size:22px;line-height:1.2;margin:0 0 8px;overflow-wrap:anywhere}.owner-review p{font-size:17px;line-height:1.5;margin:8px 0;max-width:65ch}
 .owner-review button,.owner-review a.or-button{font:650 17px system-ui;padding:13px 16px;border:0;border-radius:10px;background:#e0ebe7;color:var(--accent);text-decoration:none;cursor:pointer;min-height:48px;display:inline-flex;align-items:center;justify-content:center;text-align:center;transition:background .16s}
 .owner-review button:hover,.owner-review a.or-button:hover{filter:brightness(.96)}.owner-review button:focus-visible,.owner-review a:focus-visible,.owner-review input:focus-visible,.owner-review select:focus-visible,.owner-review summary:focus-visible{outline:3px solid #168376;outline-offset:3px}.owner-review button:disabled{opacity:.45;cursor:default}.owner-review button[aria-pressed=true],.owner-review a.or-primary{background:var(--accent);color:#fff}
 .owner-review input,.owner-review select{font:16px system-ui;color:var(--ink);background:#fff;border:1px solid #bdceca;border-radius:10px;padding:12px;min-height:48px;width:100%}.owner-review label{display:block;font-size:16px;font-weight:650;margin:12px 0 6px}.owner-review .or-back{color:var(--muted);font-size:16px;font-weight:650;text-decoration:none}
 .or-head{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}.or-project{max-width:310px;font-weight:700!important}.or-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;max-width:480px;margin:14px 0 26px;padding:5px;background:#e0ebe7;border-radius:14px}.or-tabs button{background:transparent;padding:10px 4px;font-size:16px}
 .or-workspace{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:40px;align-items:start;border-top:1px solid var(--line);padding-top:24px}.or-categories{min-width:0}.or-category{width:100%;background:transparent!important;border-radius:0!important;padding:15px 0!important;display:flex!important;justify-content:space-between!important;text-align:left!important;border-bottom:1px solid var(--line)!important;gap:12px}.or-category[aria-pressed=true]{color:var(--ink)!important;background:#e0ebe7!important;padding:15px 12px!important;border-radius:10px!important}.or-category span{display:block}.or-category strong{font-size:20px;font-weight:700;color:var(--ink)}.or-category small{font-size:15px;color:var(--muted);font-weight:450;display:block;margin-top:4px;line-height:1.35}.or-arrow{font-size:25px;color:var(--accent)}
 .or-card{background:#fff;border-radius:18px;padding:clamp(18px,3vw,30px);min-width:0}.or-card .or-primary{width:100%;margin:15px 0 8px}.or-card .or-title{font-size:34px;letter-spacing:-.04em;margin:12px 0 6px}.or-row{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}.or-muted{color:var(--muted)}.or-warn{color:#8b333b;background:#fbe9e8;padding:12px;border-radius:10px}.or-status{font-weight:700}.or-decision{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin-top:12px}.or-decision button{padding:12px 4px;font-size:16px}
 .or-progress{height:7px;background:#dfeae6;border-radius:99px;overflow:hidden;margin-top:8px}.or-progress>span{display:block;height:100%;background:#22826e}.or-details{margin-top:14px;padding:10px 0;border-top:1px solid var(--line)}.or-details summary{cursor:pointer;font-weight:650;font-size:16px;color:var(--accent)}.or-links{display:flex;flex-wrap:wrap;gap:14px;margin-top:12px}.or-links a{color:var(--accent);font-weight:700;text-decoration:underline;text-underline-offset:3px;font-size:16px;padding:7px 0}.or-entry{padding:12px 0;border-bottom:1px solid var(--line);overflow-wrap:anywhere}.or-entry:last-child{border-bottom:0}
 .or-item-list{max-height:48dvh;overflow-y:auto;border-top:1px solid var(--line);margin-top:12px}.or-item{background:transparent!important;display:flex!important;justify-content:space-between!important;width:100%;text-align:left!important;border-radius:0!important;border-bottom:1px solid var(--line)!important;padding:14px 2px!important;gap:8px;color:var(--ink)!important}.or-item span:last-child{font-size:14px;color:var(--muted)}.or-empty{border-left:2px solid var(--line);padding:22px 0 22px 24px;color:var(--muted)}.or-mobile-back{display:none!important}.or-plain{background:transparent!important;padding:8px 0!important;justify-content:flex-start!important}
 @media(max-width:720px){.or-workspace{display:block;padding-top:20px}.or-workspace.has-selection .or-categories{display:none}.or-workspace:not(.has-selection) .or-panel{display:none}.or-mobile-back{display:inline-flex!important;margin-bottom:12px}.or-head{display:block}.or-project{max-width:none}.or-card{padding:20px}.or-card .or-title{font-size:30px}.or-tabs{max-width:none;margin-bottom:20px}.or-item-list{max-height:60dvh}.or-decision button{font-size:15px}}
 @media(prefers-reduced-motion:reduce){.owner-review button,.owner-review a{transition:none}}
 `}</style>
 <div className="or-wrap"><a className="or-back" href="/">‹ Command Center</a>
 <header className="or-head"><h1>Owner review</h1><select className="or-project" aria-label="Project" value={project} onChange={e=>{const p=e.target.value==="lany"?"lany":"cartilla";setProject(p);setGroup("");setQ("");setItemId("");setBranchName("");setSnapshot(null)}}><option value="cartilla">La Cartilla de Gretel</option><option value="lany">LANY Books</option></select></header>
 <nav className="or-tabs" aria-label="Review sections">{([["features","Test"],["branches","Old work"],["approvals","Decisions"]] as const).map(([value,label])=><button key={value} aria-pressed={mode===value} onClick={()=>{setMode(value);setQ("");setGroup("");setItemId("");setBranchName("")}}>{label}</button>)}</nav>
 {mode==="features"?<div className={"or-workspace"+(group||q.trim()?" has-selection":"")}>
 <section className="or-categories"><h2>What do you want to test?</h2>
 {categories.map(c=><button key={c.id} className="or-category" aria-pressed={group===c.id} onClick={()=>{setGroup(c.id);setItemId("");setQ("")}}><span><strong>{c.name}</strong><small>{c.description}</small></span><span className="or-arrow" aria-hidden>›</span></button>)}
 <details className="or-details"><summary>Find a specific page or game</summary><input aria-label="Search all features" placeholder="Search…" value={q} onChange={e=>{setQ(e.target.value);setGroup("");setItemId("")}}/></details>
 </section>
 <section className="or-panel">
 {(group||q.trim())&&<button className="or-mobile-back or-plain" onClick={()=>{setGroup("");setQ("");setItemId("")}}>‹ All categories</button>}
 {group==="art"||group==="audio"?<article className="or-card"><h2>{category?.name}</h2>{group==="art"?<><a className="or-button or-primary" href="/art-inventory?tab=artwork">Compare original &amp; current artwork ↗</a><a className="or-button or-primary" href="/art-inventory?tab=motion">Watch movement ↗</a></>:<a className="or-button or-primary" href="/art-inventory?tab=audio">Open soundboard ↗</a>}<p className="or-muted">Existing gallery. Check the actual version before approval.</p></article>:active?<article className="or-card">
 <button className="or-plain" onClick={()=>setItemId("")}>‹ {category?.name??"Search results"}</button>
 <div className="or-row"><span className="or-muted">{visible.findIndex(i=>i.id===active.id)+1} of {visible.length}</span><span className="or-status" style={{color:activeDecision?color[activeDecision.decision]:"#647486"}}>{activeDecision?activeDecision.decision:"Not reviewed"}</span></div>
 <h2 className="or-title">{active.name}</h2><p>{active.note}</p>
 <a className="or-button or-primary" href={root+active.route} target="_blank" rel="noreferrer">Open &amp; test ↗</a>
 <div className="or-decision">{(["Approve","Improve","Reject"] as Decision[]).map(v=><button key={v} aria-pressed={activeDecision?.decision===v} style={{background:activeDecision?.decision===v?color[v]:"#edf2f0",color:activeDecision?.decision===v?"white":color[v]}} onClick={()=>decide(active,v)}>{v}</button>)}</div>
 <details className="or-details"><summary>Add a note</summary><input aria-label={"Note for "+active.name} placeholder="What should change?" value={notes[activeKey]??activeDecision?.note??""} onChange={e=>{const note=e.target.value;setNotes(old=>({...old,[activeKey]:note}));if(activeDecision)setDecisions(old=>({...old,[activeKey]:{...old[activeKey],note}}))}}/></details>
 <div className="or-row" style={{marginTop:14}}><button disabled={visible.findIndex(i=>i.id===active.id)<=0} onClick={()=>move(-1)}>‹ Previous</button><button disabled={visible.findIndex(i=>i.id===active.id)>=visible.length-1} onClick={()=>move(1)}>Next ›</button></div>
 </article>:group||q.trim()?<article className="or-card"><h2>{category?.name??"Search results"}</h2><p className="or-muted">Choose one to test. {visible.length} items.</p>{q.trim()&&<input aria-label="Refine search" value={q} onChange={e=>setQ(e.target.value)}/>}<div className="or-item-list">{visible.map(i=><button key={i.id} className="or-item" onClick={()=>setItemId(i.id)}><span>{i.name}</span><span style={{color:decisions[project+":"+i.id]?color[decisions[project+":"+i.id].decision]:undefined}}>{decisions[project+":"+i.id]?.decision??"›"}</span></button>)}{!visible.length&&<p>No matching features.</p>}</div></article>:<div className="or-empty"><h2>One thing at a time.</h2><p>Choose a category, try the real feature, and mark your decision.</p></div>}
 </section>
 </div>:mode==="branches"?<article className="or-card">
 <h2>Old work</h2><p>Find improvements that are not in the main version. Nothing is deleted here.</p>
 {project==="cartilla"&&<details className="or-details"><summary>Six recovery packages</summary><div className="or-links">{lanes.map(([name,n])=><a key={n} href={"https://github.com/ejnburrows-rgb/cartilla-de-gretel/pull/"+n} target="_blank" rel="noreferrer">{name} ↗</a>)}</div></details>}
 {busy&&<p role="status">Loading current work…</p>}{error&&<p role="alert" className="or-warn">{error} <button onClick={()=>setRefreshKey(n=>n+1)}>Retry</button></p>}
 {snapshot&&<><p className={snapshot.stale?"or-warn":"or-muted"}>{snapshot.branches.length} versions found · {snapshot.stale?"Outdated information":"Last checked "+new Date(snapshot.fetchedAt).toLocaleString()}</p>
 <input aria-label="Search old work" placeholder="Search old work…" value={q} onChange={e=>{setQ(e.target.value);setBranchName("")}}/>
 <label htmlFor="or-branch">Choose a version</label><select id="or-branch" value={selectedBranch?.name??""} onChange={e=>setBranchName(e.target.value)}>{!selectedBranch&&<option value="">No matches</option>}{filteredBranches.map(b=><option key={b.name} value={b.name}>{b.pr?.title??b.name}</option>)}</select>
 {selectedBranch&&<div className="or-entry"><h3>{selectedBranch.pr?.title??selectedBranch.name}</h3><p className="or-status">{snapshot.stale?"Not verified":selectedComparison?.status??selectedBranch.status}</p>{selectedComparison&&!snapshot.stale&&<p>{selectedComparison.ahead_by===0?"No separate changes by history. Check assets and dependencies before removing.":"Separate work exists. Inspect what can be kept before combining."}</p>}<div className="or-links">{selectedBranch.pr&&<a href={selectedBranch.pr.url} target="_blank" rel="noreferrer">View evidence ↗</a>}{selectedBranch.name!=="main"&&!snapshot.stale&&<button onClick={()=>void compare(selectedBranch)}>Check for missing work</button>}</div><details className="or-details"><summary>Technical details</summary><p>{selectedBranch.name}</p>{selectedComparison&&<p>{selectedComparison.ahead_by} ahead · {selectedComparison.behind_by} behind</p>}</details></div>}</>}
 </article>:<article className="or-card"><h2>{count} of {items.length} reviewed</h2><div className="or-progress" role="progressbar" aria-label="Review items marked" aria-valuenow={count} aria-valuemin={0} aria-valuemax={items.length}><span style={{width:(count/items.length*100)+"%"}}/></div>
 <p className="or-muted">Saved in this browser. These are review decisions, not publication approval.</p>
 <div className="or-row">{(["Approve","Improve","Reject"] as Decision[]).map(v=><span key={v} className="or-status" style={{color:color[v]}}>{marked.filter(i=>decisions[project+":"+i.id].decision===v).length} {v}</span>)}</div>
 {marked.length===0?<p>No decisions yet. Open Test to get started.</p>:<details className="or-details" open><summary>My decisions ({marked.length})</summary>{marked.map(i=>{const d=decisions[project+":"+i.id];return <div key={i.id} className="or-entry"><strong>{i.name}</strong><p style={{color:color[d.decision]}}>{d.decision}</p>{d.note&&<p>{d.note}</p>}</div>})}</details>}
 <button onClick={download} style={{marginTop:12}}>Export decisions</button>
 </article>}
 <footer style={{marginTop:24}}><p className="or-muted" style={{fontSize:15}}>Demo data only. Links open the existing application; improved versions and individual interactions still require verification.</p></footer>
 </div></main>
}
