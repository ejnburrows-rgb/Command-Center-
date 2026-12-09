"use client";
import type {Project} from "./hub-data";
import {PROJECTS,laneStatus} from "../lib/director-board.mjs";
const hub="https://github.com/ejnburrows-rgb/";
const linear="https://linear.app/ejnnbotcb";
const docs=[
 ["Workbook · 88 pages","workbook-88-page-checklist-bed9f65face0"],
 ["Flip Chart · 62 source sheets","flip-chart-62-sheet-checklist-0d333d714615"],
 ["Workbook artwork","artwork-workbook-and-cover-bb042c2ab113"],
 ["Flip Chart artwork","artwork-flip-chart-and-cover-00ec300651e6"],
 ["Voice & Tutor","voice-and-tutor-recording-checklist-40cdaf2af8c0"],
 ["LANY commercial review","lany-books-commercial-review-02570d22a2a6"]
];
export default function DirectorBoard({projects,busy,refresh}:{projects:Project[];busy:boolean;refresh:()=>void}){
 return <section className="director-board" aria-label="Two-project dashboard">
  <header className="director-header"><div><p className="director-kicker">NBO STUDIO · DIRECTOR'S HOME</p><h1>Two projects. One clear view.</h1><p>Current GitHub work, next actions and evidence. No invented progress.</p></div><button className="btn" disabled={busy} onClick={refresh}>{busy?"Checking GitHub…":"Refresh GitHub"}</button></header>
  <div className="director-quick"><a href="/prompts">Prompt library →</a><a href="/visualizer">Graphs & visualizer →</a><a href="/settings">Colors & appearance →</a><a href={linear+"/document/start-here-lany-and-la-cartilla-d7769afb11a4"} target="_blank" rel="noreferrer">Full completion plan ↗</a></div>
  <div className="director-projects">{PROJECTS.map(spec=>{
    const project=projects.find(p=>p.slug===spec.slug);
    const repo=hub+spec.slug;
    const available=!!project?.accessible&&!project.stale&&!project.limited;
    return <article className="director-card" key={spec.slug} data-project={spec.accent}>
     <div className="director-card-header"><div><p className="director-kicker">{spec.subtitle}</p><h2>{spec.name}</h2></div><span className="director-source">{available?"GitHub read":busy?"Loading":"Source limited"}</span></div>
     <p className="director-date">{project?.fetchedAt?"GitHub snapshot: "+new Date(project.fetchedAt).toLocaleString():"No GitHub snapshot yet"}{project?.stale?" · STALE":""}</p>
     <div className="director-links"><a href={repo} target="_blank" rel="noreferrer">GitHub ↗</a><a href={spec.linear} target="_blank" rel="noreferrer">Linear board ↗</a>{spec.slug==="cartilla-de-gretel"&&<a href={repo+"/issues/877"} target="_blank" rel="noreferrer">Queue #877 ↗</a>}</div>
     <div className="director-lanes">{spec.lanes.map(lane=>{
       const status=laneStatus(project,lane.pr);
       return <div className="director-lane" key={lane.title} data-tone={status.tone}><div className="director-lane-body"><div className="director-lane-title"><strong>{lane.title}</strong><small>{lane.date}</small></div><span className="director-state">{status.label}</span><p>{lane.next}</p><div className="director-lane-links"><a href={linear+"/issue/EMI-"+lane.issue} target="_blank" rel="noreferrer">Assignment ↗</a>{lane.pr!==null&&<a href={repo+"/pull/"+lane.pr} target="_blank" rel="noreferrer">GitHub #{lane.pr} ↗</a>}</div></div></div>;
     })}</div>
     <details className="director-details"><summary>Work graph · open GitHub records</summary><p>Each branch below is a tracked proposal, not a running agent or completion percentage.</p><div className="director-graph" role="group" aria-label={spec.name+" work graph"}>{spec.lanes.filter(l=>l.pr!==null).map(l=><a key={l.title} href={repo+"/pull/"+l.pr} target="_blank" rel="noreferrer" data-tone={laneStatus(project,l.pr).tone}><span>{l.title}</span><small>{laneStatus(project,l.pr).label}</small></a>)}</div><a href={"/projects/"+encodeURIComponent(spec.slug)}>Full repository detail →</a></details>
    </article>;
  })}</div>
  <details className="director-details director-panel"><summary>Documents & checklists</summary><div className="director-docs">{docs.map(([name,slug])=><a key={slug} href={linear+"/document/"+slug} target="_blank" rel="noreferrer">{name} ↗</a>)}</div></details>
  <details className="director-details director-panel"><summary>Completion calendar · December 9–12</summary><div className="director-calendar">{[["Dec 9","Games, source and image review"],["Dec 10","Gretel, audio and offline stability"],["Dec 11","LANY website, brochure and commercial readiness"],["Dec 12","Independent acceptance decisions"]].map(([date,task])=><div key={date}><strong>{date}</strong><span>{task}</span></div>)}</div><p>Targets from the saved plan, not a promise of completion. Current queue and approvals take priority.</p></details>
  <details className="director-details director-panel"><summary>More workspace tools</summary><div className="director-docs"><a href="/owner-review">Owner review</a><a href="/art-inventory">Artwork inventory</a><a href="/best-practices">Lifecycle graphs</a><a href="/projects">All repositories (archive)</a><a href="/github">GitHub inspection</a><a href="/knowledge">Knowledge</a><a href="/evidence">Evidence</a></div></details>
  <p className="director-footnote">GitHub read-only snapshots refresh through the existing cache. Linear holds the task and checklist details. No automatic agent dispatch, approval, release, or GitHub write is implied. Changes to the public dashboard must be saved through an authorized GitHub change; private edits must remain outside the public repository.</p>
 </section>
}
