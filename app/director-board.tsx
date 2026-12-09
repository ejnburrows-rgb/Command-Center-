"use client";
import {useState} from "react";
import type {Project} from "./hub-data";
import {PROJECTS,laneStatus} from "../lib/director-board.mjs";
const github="https://github.com/ejnburrows-rgb/";
const linear="https://linear.app/ejnnbotcb";
const plan=linear+"/document/start-here-lany-and-la-cartilla-d7769afb11a4";
const docs=[
 ["Student Workbook","workbook-88-page-checklist-bed9f65face0"],
 ["Teacher Flip Chart","flip-chart-62-sheet-checklist-0d333d714615"],
 ["Workbook artwork","artwork-workbook-and-cover-bb042c2ab113"],
 ["Flip Chart artwork","artwork-flip-chart-and-cover-00ec300651e6"],
 ["Gretel voice & Tutor","voice-and-tutor-recording-checklist-40cdaf2af8c0"],
 ["LANY commercial review","lany-books-commercial-review-02570d22a2a6"]
];
function ProjectMark({books}:{books:boolean}){
 return <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">{books?<><rect x="9" y="10" width="12" height="29" rx="3" fill="currentColor" opacity=".85"/><rect x="24" y="6" width="12" height="33" rx="3" stroke="currentColor" strokeWidth="2.5"/><path d="M13 30h4M28 28h4M28 32h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></>:<><path d="M24 13C18 8 11 8 5 10v25c7-2 13-1 19 4 6-5 12-6 19-4V10c-6-2-13-2-19 3Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/><path d="M24 13v25M11 17c3-.5 6 0 9 2M11 23c3-.5 6 0 9 2M28 19c3-2 6-2.5 9-2M28 25c3-2 6-2.5 9-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></>}</svg>
}
export default function DirectorBoard({projects,busy,refresh}:{projects:Project[];busy:boolean;refresh:()=>void}){
 const [expanded,setExpanded]=useState<string|null>(null);
 const [showDocs,setShowDocs]=useState(false);
 const [selectedGraph,setSelectedGraph]=useState(false);
 const active=PROJECTS.find(p=>p.slug===expanded);
 const activeProject=projects.find(p=>p.slug===expanded);
 return <section className="director-board director-modern" aria-label="Two-project dashboard">
  <header className="director-header"><div><p className="director-kicker">WORKSPACE / OVERVIEW</p><h1>Your projects<span>.</span></h1><p>Everything important, in one place.</p></div><button type="button" className="director-refresh" onClick={refresh} disabled={busy}><span aria-hidden="true">↻</span> {busy?"Checking":"Refresh"}</button></header>
  <div className="director-section-label"><span>Active projects</span><small>02</small></div>
  <div className="director-projects">{PROJECTS.map(spec=>{
   const project=projects.find(p=>p.slug===spec.slug);
   const books=spec.slug==="lany-books-web";
   const available=!!project?.accessible&&!project.stale&&!project.limited;
   const refs=[...new Set(spec.lanes.map(l=>l.pr).filter((n):n is number=>n!==null))];
   const matching=available?refs.filter(n=>project?.items.some(item=>item.kind==="pr"&&item.number===n)):[];
   const next=books?spec.lanes[0]:spec.lanes.find(l=>l.issue===7)??spec.lanes[0];
   const status=laneStatus(project,next.pr);
   return <article className="director-card" data-project={spec.accent} key={spec.slug}>
    <div className="director-card-hero"><div className="director-mark"><ProjectMark books={books}/></div><div className="director-orbit" aria-hidden="true"><i/><i/><i/></div><div className="director-card-source"><span data-available={available}/>{available?"GitHub connected":busy?"Checking source":"Source unavailable / stale"}</div></div>
    <div className="director-card-body"><p className="director-kicker">{books?"PUBLISHING":"EDUCATION"}</p><h2>{spec.name}</h2><p className="director-subtitle">{books?"Website · school sales":"Workbook · Flip Chart · Tutor"}</p>
     <div className="director-summary"><div><strong>{available?matching.length:"—"}</strong><small>Tracked open changes</small></div><div><strong>{books?4:5}</strong><small>Workstreams</small></div></div>
     <div className="director-next"><span>PLANNED NEXT</span><strong>{books?"Review the website and brochure":"Fix syllable-game completion"}</strong><small>{status.label}</small></div>
     <button type="button" className="director-open" aria-expanded={expanded===spec.slug} aria-controls="director-project-details" onClick={()=>{setExpanded(expanded===spec.slug?null:spec.slug);setSelectedGraph(false)}}>{expanded===spec.slug?"Close details":"View project"}<span aria-hidden="true">{expanded===spec.slug?"−":"↗"}</span></button>
     <div className="director-links"><a href={github+spec.slug} target="_blank" rel="noreferrer">GitHub ↗</a><a href={spec.linear} target="_blank" rel="noreferrer">Linear ↗</a></div>
    </div>
   </article>
  })}</div>
  {active&&<section className="director-inspector" id="director-project-details"><header><div><p className="director-kicker">PROJECT DETAILS</p><h2>{active.name}</h2><p>{activeProject?.fetchedAt?"Source observed "+new Date(activeProject.fetchedAt).toLocaleString():"Source timestamp unavailable"}{activeProject?.stale?" · stale":""}</p></div><button className="director-refresh" onClick={()=>setExpanded(null)}>Close</button></header><div className="director-tabs" role="group" aria-label="Project detail view"><button aria-pressed={!selectedGraph} onClick={()=>setSelectedGraph(false)}>Workstreams</button><button aria-pressed={selectedGraph} onClick={()=>setSelectedGraph(true)}>Graph</button></div><div className={selectedGraph?"director-graph":"director-lanes"}>{active.lanes.map(lane=>{const s=laneStatus(activeProject,lane.pr);return <div key={lane.title} className="director-lane" data-tone={s.tone}><div className="director-lane-body"><div className="director-lane-title"><strong>{lane.title}</strong><small>{s.label}</small></div><p>{lane.next}</p><div className="director-lane-links"><a href={linear+"/issue/EMI-"+lane.issue} target="_blank" rel="noreferrer">Linear assignment ↗</a>{lane.pr!==null&&<a href={github+active.slug+"/pull/"+lane.pr} target="_blank" rel="noreferrer">GitHub #{lane.pr} ↗</a>}</div></div></div>})}</div><div className="director-links"><a href={"/projects/"+active.slug}>Full repository →</a>{active.slug==="cartilla-de-gretel"&&<a href={github+active.slug+"/issues/877"} target="_blank" rel="noreferrer">Canonical queue #877 ↗</a>}</div></section>}
  <nav className="director-utility" aria-label="Workspace shortcuts"><a href="/prompts"><span aria-hidden="true">≡</span>Prompts <b>↗</b></a><a href="/visualizer"><span aria-hidden="true">⌘</span>Graphs <b>↗</b></a><button aria-expanded={showDocs} onClick={()=>setShowDocs(!showDocs)}><span aria-hidden="true">▤</span>Documents <b>{showDocs?"−":"+"}</b></button><a href={plan} target="_blank" rel="noreferrer"><span aria-hidden="true">↗</span>Completion plan <b>↗</b></a></nav>
  {showDocs&&<section className="director-inspector"><h2>Project documents</h2><div className="director-docs">{docs.map(([name,slug])=><a key={slug} href={linear+"/document/"+slug} target="_blank" rel="noreferrer">{name} ↗</a>)}</div></section>}
  <footer className="director-footnote"><span>GitHub evidence · Linear assignments</span><span>Read-only sync · no agent activity inferred</span></footer>
 </section>
}
