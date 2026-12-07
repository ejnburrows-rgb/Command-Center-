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
 const [mode,setMode]=useState<"features"|"branches">("features");
 const [group,setGroup]=useState("Games");
 const [q,setQ]=useState("");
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
 return <main className="owner-review">
 <style>{`
 .owner-review{--ink:#162c40;background:#eef3f4;color:var(--ink);min-height:100vh;padding:clamp(14px,3vw,36px);font-family:system-ui,sans-serif}
 .owner-review *{box-sizing:border-box}.owner-review h1{font-size:clamp(30px,5vw,48px);line-height:1.1;margin:0 0 12px}.owner-review h2{font-size:25px;margin:0 0 12px}
 .owner-review p{margin:8px 0;line-height:1.45}.or-hero{background:#173f49;color:white;padding:clamp(20px,4vw,36px);border-radius:24px;margin-bottom:20px}
 .or-controls{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0}.owner-review button,.owner-review a.or-button{font:700 16px system-ui;padding:13px 16px;border:0;border-radius:12px;background:#fff;color:#173f49;text-decoration:none;cursor:pointer;min-height:48px;display:inline-flex;align-items:center;justify-content:center}
 .owner-review button[aria-pressed=true],.owner-review a.or-primary{background:#173f49;color:white}.owner-review input,.owner-review select{font:16px system-ui;color:#162c40;background:#fff;border:1px solid #abbfc5;border-radius:12px;padding:12px;min-height:48px;width:100%}
 .or-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,285px),1fr));gap:14px}.or-card{padding:19px;border-radius:18px;background:#fff;border:1px solid #d7e2e5;box-shadow:0 4px 15px #173f490a;min-width:0}.or-card h3{font-size:22px;margin:0 0 8px;overflow-wrap:anywhere}
 .or-card p{font-size:16px}.or-note{font-size:16px;color:#4e5d68}.or-banner{background:#dcebe5;padding:18px;border-radius:18px;margin:14px 0}.or-warn{background:#fae7e2;padding:14px;border-radius:12px;color:#762d32}.or-status{font-weight:800;font-size:16px}.or-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:start}.or-row a{overflow-wrap:anywhere}.or-lanes{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px}.or-lanes a{background:#fff;border-radius:14px;padding:14px;color:#173f49;font-weight:800;text-decoration:none;min-height:70px}
 @media(max-width:520px){.or-row{grid-template-columns:1fr}.owner-review button,.owner-review a.or-button{padding:12px}.or-card{padding:15px}}
 `}</style>
 <header className="or-hero"><p style={{fontWeight:800,color:"#bce2d4"}}>NBO / OWNER REVIEW</p><h1>Test. Decide. Finish.</h1><p>Actual application links, recovery work and your decisions in one place.</p><p><strong>{count} of {items.length}</strong> review items marked on this device — not a completion percentage.</p></header>
 <div className="or-controls"><button aria-pressed={project==="cartilla"} onClick={()=>{setProject("cartilla");setGroup("Games");setQ("")}}>La Cartilla de Gretel</button><button aria-pressed={project==="lany"} onClick={()=>{setProject("lany");setGroup("LANY Books");setQ("")}}>LANY Books</button></div>
 <div className="or-controls"><button aria-pressed={mode==="features"} onClick={()=>{setMode("features");setQ("")}}>Visual testing</button><button aria-pressed={mode==="branches"} onClick={()=>{setMode("branches");setQ("")}}>Recover old work</button><a className="or-button or-primary" href={root} target="_blank" rel="noreferrer">Open current application ↗</a><button onClick={download}>Export my decisions</button></div>
 {project==="cartilla"&&<div className="or-banner"><h2>Recovery packages</h2><p>Existing work awaiting integration or review. Open the source evidence; candidate playback is not claimed.</p><div className="or-lanes">{lanes.map(([name,n])=><a key={n} href={"https://github.com/ejnburrows-rgb/cartilla-de-gretel/pull/"+n} target="_blank" rel="noreferrer">{name} ↗</a>)}</div></div>}
 {mode==="features"?<>
 <div className="or-banner"><h2>Actual product, not a mockup</h2><p>Open a feature in the published application. Some pages and sheets require navigation inside the book. Use demonstration data only. Your decisions stay in this browser and are not release authorization.</p>{project==="cartilla"&&<div className="or-controls"><a className="or-button" href="/art-inventory?tab=artwork">Artwork comparisons{inv?" ("+inv.slots.length+")":""}</a><a className="or-button" href="/art-inventory?tab=motion">Motion gallery{inv?" ("+inv.motion.length+")":""}</a><a className="or-button" href="/art-inventory?tab=audio">Existing soundboard</a></div>}</div>
 <div className="or-controls">{groups.map(g=><button key={g} aria-pressed={group===g&&!q} onClick={()=>{setGroup(g);setQ("")}}>{g}</button>)}</div>
 <input aria-label="Search review items" placeholder="Search any feature or page..." value={q} onChange={e=>setQ(e.target.value)}/>
 <p className="or-note">{visible.length} items shown. Current links are source-checked, not proof of every interaction working.</p>
 <div className="or-grid">{visible.map(item=>{const k=project+":"+item.id;const d=decisions[k];return <article className="or-card" key={k}><h3>{item.name}</h3><p>{item.note}</p><p className="or-status" style={{color:d?color[d.decision]:"#647486"}}>{d?d.decision+" — local observation":"Not yet reviewed"}</p><div className="or-controls"><a className="or-button or-primary" href={root+item.route} target="_blank" rel="noreferrer">Open actual feature ↗</a></div><input aria-label={"Note for "+item.name} placeholder="What should change?" value={notes[k]??d?.note??""} onChange={e=>setNotes(old=>({...old,[k]:e.target.value}))}/><div className="or-controls">{(["Approve","Improve","Reject"] as Decision[]).map(v=><button key={v} aria-pressed={d?.decision===v} style={{background:d?.decision===v?color[v]:"#edf2f4",color:d?.decision===v?"white":color[v]}} onClick={()=>decide(item,v)}>{v}</button>)}</div></article>})}</div></>:<>
 <h2>Branch recovery</h2><p>Review live GitHub evidence. Old does not mean disposable. Nothing is deleted, merged or published from this public view.</p>{busy&&<p>Loading current branch list…</p>}{error&&<p className="or-warn">{error}</p>}{snapshot&&<><p className={snapshot.stale?"or-warn":"or-note"}>{snapshot.branches.length} branches · {snapshot.stale?"Stale snapshot":"Observed"} {new Date(snapshot.fetchedAt).toLocaleString()}</p><input placeholder="Find a branch or improvement…" aria-label="Search branches" value={q} onChange={e=>setQ(e.target.value)}/><div className="or-grid" style={{marginTop:14}}>{snapshot.branches.filter(b=>(b.name+" "+(b.pr?.title??"")).toLowerCase().includes(q.toLowerCase())).map(b=>{const c=comparisons[repo+":"+b.sha];return <article key={b.name} className="or-card"><h3>{b.pr?.title??b.name}</h3><p className="or-status">{c?.status??b.status}</p><p className="or-note" style={{overflowWrap:"anywhere"}}>{b.name}</p>{c&&<p>{c.ahead_by} commits unique by ancestry; {c.behind_by} behind. Content/dependencies still need review.</p>}<div className="or-controls">{b.pr&&<a className="or-button" href={b.pr.url} target="_blank" rel="noreferrer">Evidence ↗</a>}{b.name!=="main"&&!snapshot.stale&&<button onClick={()=>void compare(b)}>Compare with main</button>}</div></article>})}</div></>}</>}
 </main>
}
