import {NextRequest,NextResponse} from "next/server";
import {allPages,github,errorText} from "@/lib/public-github";
import {serverSnapshot} from "@/lib/server-snapshot";

export const dynamic="force-dynamic";
type Ref={name:string;commit:{sha:string};protected:boolean};
type Pull={number:number;title:string;draft:boolean;head:{ref:string;sha:string;repo?:{full_name:string}}};
const allowed=new Set(["cartilla-de-gretel","lany-books-web"]);
const shaPattern=/^[0-9a-f]{40}$/i;
export async function GET(req:NextRequest){
 const project=req.nextUrl.searchParams.get("project")||"";
 if(!allowed.has(project))return NextResponse.json({error:"Unknown project"},{status:400});
 const base="/repos/ejnburrows-rgb/"+project;
 const head=req.nextUrl.searchParams.get("head"),main=req.nextUrl.searchParams.get("main");
 try{
  if(head||main){
   if(!head||!main||!shaPattern.test(head)||!shaPattern.test(main))return NextResponse.json({error:"Exact revisions required"},{status:400});
   const r=await serverSnapshot("review-compare:"+project+":"+main+":"+head,3600000,async()=>{
    const [comparison,revision]=await Promise.all([github(base+"/compare/"+main+"..."+head),github(base+"/commits/"+head)]);
    const c=comparison.data;
    if(!["identical","ahead","behind","diverged"].includes(c.status)||typeof c.ahead_by!=="number"||typeof c.behind_by!=="number")throw new Error("Incomplete comparison");
    return {status:c.status,ahead:c.ahead_by,behind:c.behind_by,date:revision.data?.commit?.committer?.date||null,head,main};
   });
   return NextResponse.json({...r.value,fetchedAt:r.fetchedAt,stale:r.stale,error:r.error});
  }
  const r=await serverSnapshot("review-branches:"+project,300000,async()=>{
   const [refs,pulls]=await Promise.all([allPages<Ref>(base+"/branches?"),allPages<Pull>(base+"/pulls?state=open")]);
   const names=new Set(refs.map(x=>x.name)),current=refs.find(x=>x.name==="main");
   if(names.size!==refs.length||!current||!shaPattern.test(current.commit.sha)||refs.some(x=>!shaPattern.test(x.commit.sha)))throw new Error("Incomplete branch inventory");
   return {main:current.commit.sha,branches:refs.map(x=>({name:x.name,sha:x.commit.sha,protected:x.protected,prs:pulls.filter(p=>p.head?.repo?.full_name==="ejnburrows-rgb/"+project&&p.head.ref===x.name).map(p=>({number:p.number,title:p.title,draft:p.draft,sha:p.head.sha}))}))};
  });
  return NextResponse.json({...r.value,fetchedAt:r.fetchedAt,stale:r.stale,error:r.error},{headers:{"Cache-Control":"no-store"}});
 }catch(e){return NextResponse.json({error:errorText(e)},{status:502});}
}
