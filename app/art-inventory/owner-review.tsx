"use client";
import {useEffect,useMemo,useState} from "react";
import {reviewItems,lanyItems} from "../../lib/owner-review.mjs";
import type {Inventory} from "../../lib/art-inventory";
const CARTILLA="https://cartilla-de-gretel-psi.vercel.app",LANY="https://lany-books-web-delta.vercel.app";
type Item={id:string;group:string;name:string;route:string;note:string};
type Branch={name:string;sha:string;protected:boolean;status:string;pr:{number:number;title:string;url:string;draft:boolean}|null};
type Snapshot={branches:Branch[];fetchedAt:string;stale:boolean;main:{sha:string};error?:string};
type Decision="Approve"|"Improve"|"Reject";
type RecordEntry={decision:Decision;note:string;at:string;source:string};
const lanes=[["Curriculum",1324],["Audio & interactions",1325],["Games & motion",1326],["Artwork",1327],["Reliability",1328],["Tutor",1073]] as const;
const color={Approve:"#147d5d",Improve:"#a06a1a",Reject:"#ac3c49"};
export default function OwnerReview({inv}:{inv?:Inventory}){
 const [project,setProject]=useState<"cartilla"|"lany">("cartilla");
 const [mode,setMode]=useState<"features"|"branches"|"approvals">("features");
 const [group,setGroup]=useState("Games");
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
 const groups=Array.from(new Set(items.map(i=>i.group)));
 const visible=items.filter(i=>(q.trim()||i.group===group)&&i.name.toLowerCase().includes(q.trim().toLowerCase()));
 const source=project==="cartilla"?"Published Cartilla — owner observation; verify version before release":"Published LANY — owner observation; verify version before release";
 useEffect(()=>{try{const saved=localStorage.getItem("nbo-owner-review-v1");if(saved)setDecisions(JSON.parse(saved))}catch{}setLoaded(true)},[]);
 useEffect(()=>{if(loaded)try{localStorage.setItem("nbo-owner-review-v1",JSON.stringify(decisions))}catch{}},[decisions,loaded]);
 useEffect(()=>{if(mode!=="branches")return;const abort=new AbortController();setSnapshot(null);setComparisons({});setError("");setBusy(true);fetch("/api/review-branches?repo="+repo,{signal:abort.signal,cache:"no-store"}).then(async r=>{const d=await r.json();if(!r.ok)throw Error(d.error||"Could not load branches");if(!abort.signal.aborted)setSnapshot(d)}).catch(e=>{if(!abort.signal.aborted)setError(String(e.message))}).finally(()=>{if(!abort.signal.aborted)setBusy(false)});return()=>abort.abort()},[mode,repo]);
 async function compare(b:Branch){
  setError("");
  try{const r=await fetch("/api/review-branches?repo="+repo+"&branch="+encodeURIComponent(b.name),{cache:"no-store"});const d=await r.json();if(!r.ok||d.stale||d.sha!==b.sha||d.mainSha!==snapshot?.main.sha)throw Error(d.error||"Branch changed; refresh required");setComparisons(old=>({...old,[repo+":"+b.sha]:d}))}catch(e){setError(e instanceof Error?e.message:"Comparison unavailable")}
 }
 function decide(item:Item,decision:Decision){const key=project+":"+item.id;setDecisions(old=>({...old,[key]:{decision,note:notes[key]??old[key]?.note??"",at:new Date().toISOString(),source}}))}
 function download(){const url=URL.createObjectURL(new Blob([JSON.stringify(decisions,null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download="owner-review-decisions.json";a.click();URL.revokeObjectURL(url)}
 const count=items.filter(i=>decisions[project+":"+i.id]).length;
 const active=visible.find(i=>i.id===itemId)??visible[0];
 const filteredBranches=(snapshot?.branches??[]).filter(b=>(b.name+" "+(b.pr?.title??"")).toLowerCase().includes(q.toLowerCase()));
 const selectedBranch=filteredBranches.find(b=>b.name===branchName)??filteredBranches[0];
 const selectedComparison=selectedBranch?comparisons[repo+":"+selectedBranch.sha]:undefined;
 const activeKey=active?project+":"+active.id:"";
 const activeDecision=decisions[activeKey];
 const marked=items.filter(i=>decisions[project+":"+i.id]);
 const move=(direction:number)=>{const index=visible.findIndex(i=>i.id===active?.id);const next=visible[index+direction];if(next)setItemId(next.id)};

 return <main className="owner-review">
 <style>{`
 .owner-review{--ink:#192c39;--accent:#174d50;background:#eff4f3;color:var(--ink);min-height:100vh;padding:clamp(14px,3vw,28px);font-family:system-ui,sans-serif}
 .owner-review *{box-sizing:border-box}.or-wrap{max-width:880px;margin:0 auto}.owner-review h1{font-size:clamp(27px,4vw,37px);letter-spacing:-.035em;line-height:1.1;margin:0}.owner-review h2{font-size:25px;margin:0 0 10px}.owner-review h3{font-size:21px;margin:0 0 8px;overflow-wrap:anywhere}
 .owner-review p{font-size:16px;line-height:1.5;margin:8px 0}.or-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:16px}
 .or-head .or-project{width:auto;min-width:160px;max-width:100%;font-weight:750}
 .owner-review button,.owner-review a.or-button{font:700 16px system-ui;padding:11px 15px;border:0;border-radius:10px;background:#fff;color:var(--accent);text-decoration:none;cursor:pointer;min-height:46px;display:inline-flex;align-items:center;justify-content:center}
 .owner-review button:focus-visible,.owner-review a:focus-visible,.owner-review input:focus-visible,.owner-review select:focus-visible,.owner-review summary:focus-visible{outline:3px solid #168376;outline-offset:3px}
 .owner-review button:disabled{opacity:.4;cursor:default}.owner-review button[aria-pressed=true],.owner-review a.or-primary{background:var(--accent);color:#fff}
 .owner-review input,.owner-review select{font:16px system-ui;color:var(--ink);background:#fff;border:1px solid #c6d5d3;border-radius:10px;padding:11px;min-height:46px;width:100%}.owner-review label{display:block;font-size:15px;font-weight:700;margin-bottom:6px}
 .or-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;padding:5px;background:#dfe9e6;border-radius:14px;margin-bottom:18px}.or-tabs button{background:transparent;padding:12px 5px}
 .or-card{background:#fff;border:1px solid #d8e3df;border-radius:18px;padding:clamp(16px,3vw,24px);margin-top:14px;min-width:0}.or-selectors{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:12px}.or-card .or-primary{width:100%;margin:12px 0}
 .or-row{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}.or-muted{color:#52676d}.or-warn{color:#8b333b;background:#fbe9e8;padding:12px;border-radius:10px}
 .or-decision{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin-top:12px}.or-decision button{padding:10px 4px}.or-status{font-weight:750}.or-progress{height:7px;background:#dfeae6;border-radius:99px;overflow:hidden;margin-top:8px}.or-progress>span{display:block;height:100%;background:#22826e}
 .or-details{margin-top:14px;background:#fff;border:1px solid #d8e3df;border-radius:12px;padding:14px}.or-details summary{cursor:pointer;font-weight:750;font-size:16px}.or-links{display:flex;flex-wrap:wrap;gap:10px;margin-top:10px}.or-links a{color:var(--accent);font-weight:700;text-decoration:underline;text-underline-offset:3px;font-size:16px;padding:6px 0}.or-entry{padding:12px 0;border-bottom:1px solid #e5ece9;overflow-wrap:anywhere}.or-entry:last-child{border-bottom:0}
 @media(max-width:520px){.or-selectors{grid-template-columns:1fr}.or-head .or-project{width:100%}.or-card h2{font-size:23px}.or-tabs button{font-size:15px}}
 `}</style>
 <div className="or-wrap">
 <header className="or-head"><h1>Owner Review</h1><select className="or-project" aria-label="Project" value={project} onChange={e=>{const p=e.target.value==="lany"?"lany":"cartilla";setProject(p);setGroup(p==="lany"?"LANY Books":"Games");setQ("");setItemId("");setBranchName("")}}><option value="cartilla">La Cartilla de Gretel</option><option value="lany">LANY Books</option></select></header>
 <nav className="or-tabs" aria-label="Review sections">{([["features","Test"],["branches","Recover"],["approvals","Approvals"]] as const).map(([value,label])=><button key={value} aria-pressed={mode===value} onClick={()=>{setMode(value);setQ("")}}>{label}</button>)}</nav>
 {mode==="features"?<>
 <div className="or-selectors">
 <div><label htmlFor="or-group">Category</label><select id="or-group" value={group} onChange={e=>{setGroup(e.target.value);setQ("");setItemId("")}}>{groups.map(g=><option key={g}>{g}</option>)}</select></div>
 <div><label htmlFor="or-item">Choose what to test</label><select id="or-item" value={active?.id??""} onChange={e=>setItemId(e.target.value)}>{!active&&<option value="">No matches</option>}{visible.map(i=><option key={i.id} value={i.id}>{i.name}{decisions[project+":"+i.id]?" — "+decisions[project+":"+i.id].decision:""}</option>)}</select></div>
 </div>
 {active&&<article className="or-card">
 <div className="or-row"><span className="or-muted">{visible.findIndex(i=>i.id===active.id)+1} of {visible.length}</span><span className="or-status" style={{color:activeDecision?color[activeDecision.decision]:"#647486"}}>{activeDecision?activeDecision.decision:"Not reviewed"}</span></div>
 <h2>{active.name}</h2><p>{active.note}</p>
 <a className="or-button or-primary" href={root+active.route} target="_blank" rel="noreferrer">Open &amp; test ↗</a>
 <div className="or-decision">{(["Approve","Improve","Reject"] as Decision[]).map(v=><button key={v} aria-pressed={activeDecision?.decision===v} style={{background:activeDecision?.decision===v?color[v]:"#edf2f0",color:activeDecision?.decision===v?"white":color[v]}} onClick={()=>decide(active,v)}>{v}</button>)}</div>
 <details className="or-details"><summary>Add a note</summary><input aria-label={"Note for "+active.name} placeholder="What should change?" value={notes[activeKey]??activeDecision?.note??""} onChange={e=>{const note=e.target.value;setNotes(old=>({...old,[activeKey]:note}));if(activeDecision)setDecisions(old=>({...old,[activeKey]:{...old[activeKey],note}}))}}/></details>
 <div className="or-row" style={{marginTop:14}}><button disabled={visible.findIndex(i=>i.id===active.id)<=0} onClick={()=>move(-1)}>← Previous</button><button disabled={visible.findIndex(i=>i.id===active.id)>=visible.length-1} onClick={()=>move(1)}>Next →</button></div>
 </article>}
 <details className="or-details"><summary>Find any page or feature</summary><input aria-label="Search review items" placeholder="Search all categories…" value={q} onChange={e=>{setQ(e.target.value);setItemId("")}}/></details>
 {project==="cartilla"&&<details className="or-details"><summary>Artwork, motion &amp; audio</summary><div className="or-links"><a href="/art-inventory?tab=artwork">Artwork{inv?" ("+inv.slots.length+")":""}</a><a href="/art-inventory?tab=motion">Motion gallery</a><a href="/art-inventory?tab=audio">Soundboard</a></div></details>}
 <p className="or-muted">Use demo data only. Links open the current application; individual interactions are not pre-certified.</p>
 </>:mode==="branches"?<>
 <article className="or-card"><h2>Recover existing work</h2><p>Compare old work before deciding what to keep. Nothing is deleted here.</p>
 {project==="cartilla"&&<details className="or-details"><summary>Six recovery packages</summary><div className="or-links">{lanes.map(([name,n])=><a key={n} href={"https://github.com/ejnburrows-rgb/cartilla-de-gretel/pull/"+n} target="_blank" rel="noreferrer">{name} ↗</a>)}</div></details>}
 {busy&&<p>Loading branches…</p>}{error&&<p role="alert" className="or-warn">{error}</p>}
 {snapshot&&<><p className={snapshot.stale?"or-warn":"or-muted"}>{snapshot.branches.length} branches · {snapshot.stale?"Stale snapshot":"Last checked"} {new Date(snapshot.fetchedAt).toLocaleString()}</p>
 <input aria-label="Search branches" placeholder="Find old work…" value={q} onChange={e=>{setQ(e.target.value);setBranchName("")}}/>
 <label htmlFor="or-branch" style={{marginTop:12}}>Choose work to inspect</label><select id="or-branch" value={selectedBranch?.name??""} onChange={e=>setBranchName(e.target.value)}>{!selectedBranch&&<option value="">No matches</option>}{filteredBranches.map(b=><option key={b.name} value={b.name}>{b.pr?.title??b.name}</option>)}</select>
 {selectedBranch&&<div className="or-entry"><h3>{selectedBranch.pr?.title??selectedBranch.name}</h3><p className="or-status">{snapshot.stale?"Unverified":selectedComparison?.status??selectedBranch.status}</p>{selectedComparison&&!snapshot.stale&&<p>{selectedComparison.ahead_by} commits unique by ancestry; {selectedComparison.behind_by} behind. Content and dependencies still need review.</p>}<div className="or-links">{selectedBranch.pr&&<a href={selectedBranch.pr.url} target="_blank" rel="noreferrer">Evidence ↗</a>}{selectedBranch.name!=="main"&&!snapshot.stale&&<button onClick={()=>void compare(selectedBranch)}>Compare with main</button>}</div><details><summary>Technical details</summary><p>{selectedBranch.name}</p></details></div>}</>}
 </article></>:<>
 <article className="or-card"><h2>{count} of {items.length} reviewed</h2><div className="or-progress" role="progressbar" aria-label="Review items marked" aria-valuenow={count} aria-valuemin={0} aria-valuemax={items.length}><span style={{width:(count/items.length*100)+"%"}}/></div>
 <p className="or-muted">Your decisions are saved on this browser, not shared or published. This is review progress, not project completion.</p>
 <div className="or-row">{(["Approve","Improve","Reject"] as Decision[]).map(v=><span key={v} className="or-status" style={{color:color[v]}}>{marked.filter(i=>decisions[project+":"+i.id].decision===v).length} {v}</span>)}</div>
 <button onClick={download} style={{marginTop:12,background:"#174d50",color:"#fff"}}>Export decisions</button>
 {marked.length>0&&<details className="or-details"><summary>Review history ({marked.length})</summary>{marked.map(i=>{const d=decisions[project+":"+i.id];return <div key={i.id} className="or-entry"><strong>{i.name}</strong><p style={{color:color[d.decision]}}>{d.decision}</p>{d.note&&<p>{d.note}</p>}</div>})}</details>}
 </article></>}
 </div>
 </main>
}
