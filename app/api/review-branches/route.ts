import {NextRequest,NextResponse} from "next/server";
import {allPages,github,errorText} from "@/lib/public-github";
import {serverSnapshot} from "@/lib/server-snapshot";
import {branchDisposition} from "@/lib/owner-review.mjs";
export const dynamic="force-dynamic";
type Branch={name:string;commit:{sha:string};protected:boolean};
type Pull={number:number;title:string;html_url:string;draft:boolean;head:{ref:string;sha:string;repo?:{full_name:string}|null}};
export async function GET(req:NextRequest){
 const repo=req.nextUrl.searchParams.get("repo");
 if(repo!=="cartilla-de-gretel"&&repo!=="lany-books-web")return NextResponse.json({error:"Unknown project"},{status:400});
 const base="/repos/ejnburrows-rgb/"+repo;
 try{
 const snap=await serverSnapshot("owner-review-branches:"+repo,5*60*1000,async()=>{
  const [branches,pulls]=await Promise.all([allPages<Branch>(base+"/branches"),allPages<Pull>(base+"/pulls?state=open")]);
  const main=branches.find(b=>b.name==="main");
  if(!main)throw new Error("Main unavailable");
  if(new Set(branches.map(b=>b.name)).size!==branches.length)throw new Error("Branch list changed during read");
  return {main:{name:main.name,sha:main.commit.sha},branches:branches.map(b=>{
   const pr=pulls.find(p=>p.head.ref===b.name&&p.head.sha===b.commit.sha&&p.head.repo?.full_name==="ejnburrows-rgb/"+repo);
   return {name:b.name,sha:b.commit.sha,protected:b.protected,pr:pr?{number:pr.number,title:pr.title,url:pr.html_url,draft:pr.draft}:null};
  })};
 });
 const requested=req.nextUrl.searchParams.get("branch");
 if(requested){
  const branch=snap.value.branches.find(b=>b.name===requested);
  if(!branch)return NextResponse.json({error:"Branch not in current snapshot"},{status:404});
  if(snap.stale)return NextResponse.json({error:"Snapshot stale; refresh before comparison"},{status:503});
  const comparison=await serverSnapshot("owner-review-compare:"+repo+":"+snap.value.main.sha+":"+branch.sha,5*60*1000,async()=>{
   const {data}=await github(base+"/compare/"+snap.value.main.sha+"..."+branch.sha);
   if(typeof data.ahead_by!=="number"||typeof data.behind_by!=="number")throw new Error("Incomplete comparison");
   return {ahead_by:data.ahead_by,behind_by:data.behind_by};
  });
  return NextResponse.json({name:branch.name,mainSha:snap.value.main.sha,sha:branch.sha,...comparison.value,status:branchDisposition(branch,snap.value.main,comparison.value,comparison.stale),fetchedAt:comparison.fetchedAt,stale:comparison.stale});
 }
 return NextResponse.json({main:snap.value.main,branches:snap.value.branches.map(b=>({...b,status:branchDisposition(b,snap.value.main,undefined,snap.stale)})),fetchedAt:snap.fetchedAt,stale:snap.stale,error:snap.error});
 }catch(e){return NextResponse.json({error:errorText(e)},{status:503})}
}
