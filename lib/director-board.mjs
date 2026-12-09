// Public project links and dated owner plan; never infer completion or agent execution from an open-PR list.
export const PROJECTS = [
 {slug:"cartilla-de-gretel",name:"La Cartilla de Gretel",subtitle:"Student Workbook · Teacher Flip Chart",accent:"blue",linear:"https://linear.app/ejnnbotcb/project/la-cartilla-de-gretel-c7b8f0b5fa6a",lanes:[
 {title:"Audio, speech & interactions",issue:5,pr:1325,next:"Authentic voice, pencil, page-turn and progress checks",date:"Dec 10"},
 {title:"Images & visual fidelity",issue:6,pr:1327,next:"Review the 13 existing replacement candidates",date:"Dec 9"},
 {title:"Games & motion",issue:7,pr:1326,next:"First priority: reproduce and repair syllable-game finish",date:"Dec 9"},
 {title:"Curriculum & book fidelity",issue:8,pr:1324,next:"Compare 88 Workbook pages and 62 source sheets; preserve 85 → 88",date:"Dec 9"},
 {title:"Performance & stability",issue:9,pr:1328,next:"Old-tab recovery without losing prepared offline lessons",date:"Dec 10"},
 {title:"Gretel Offline Tutor",issue:5,pr:1073,next:"Existing draft; real voice, microphone and offline lesson proof",date:"Dec 10"}]},
 {slug:"lany-books-web",name:"LANY Books",subtitle:"Publisher · Website · School sales",accent:"teal",linear:"https://linear.app/ejnnbotcb/project/lany-books-launch-7bc723d9096d",lanes:[
 {title:"Website & customer contact",issue:10,pr:50,next:"Review storefront and brochure delivery; inquiry receiver not verified",date:"Dec 11"},
 {title:"Product, pricing & fulfillment",issue:11,pr:null,next:"Confirm terms, rights, stock and school ordering",date:"Dec 11"},
 {title:"School research & HubSpot",issue:12,pr:null,next:"Reconcile researched prospects privately; no outreach",date:"Dec 11"},
 {title:"Brand, marketing & launch",issue:13,pr:50,next:"Verify ten-page brochure and existing visual assets",date:"Dec 11"}]}
];
/** @param {{accessible?:boolean,stale?:boolean,limited?:boolean,items?:{kind:string,number:number,draft?:boolean}[]}|undefined} project @param {number|null} pr */
export function laneStatus(project,pr){
 if(pr===null)return {label:"Owner / commercial task",tone:"neutral"};
 if(!project?.accessible||project.stale||project.limited)return {label:"Source unavailable / stale",tone:"waiting"};
 const match=project.items?.find(x=>x.kind==="pr"&&x.number===pr);
 if(!match)return {label:"Not in open list · verify",tone:"waiting"};
 return match.draft?{label:"Draft · not live",tone:"waiting"}:{label:"Open · review required",tone:"review"};
}
/** @param {unknown} payload */
export function normalizeLibrary(payload){
 if(!payload||typeof payload!=="object")return [];
 const data=/** @type {any} */(payload);
 const rows=Array.isArray(data.files)?data.files:Array.isArray(data.items)?data.items:[];
 return rows.filter(row=>row&&typeof row.id==="string"&&typeof (row.body??row.prompt)==="string").map(row=>({
  id:row.id,title:String(row.title??row.id),category:String(row.category??"Reference"),
  project:String(row.project??"All projects"),summary:String(row.summary??"Read the source before using."),
  path:String(row.sourcePath??row.path??""),prompt:String(row.body??row.prompt),
  updatedAt:String(row.updatedAt??"Not recorded"),tags:Array.isArray(row.tags)?row.tags.map(String):[]
 }));
}
