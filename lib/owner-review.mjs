// Owner review: conservative classifications. No destructive actions.
export function branchDisposition(branch, main, comparison, stale = false) {
  if (stale || !main || !branch?.sha) return "Unverified";
  if (branch.name === "main") return "Main";
  if (branch.protected) return "Protected";
  if (branch.sha === main.sha) return "Same revision as main";
  if (!comparison) return branch.pr ? "Open work" : "Needs comparison";
  if (comparison.ahead_by === 0) return "No unique commits";
  if (comparison.ahead_by > 0) return "Unmerged work — inspect";
  return "Unverified";
}
export function reviewItems() {
  const root="/cartilla";
  return [
    {id:"workbook",group:"Workbook",name:"Complete Workbook",route:root+"/cuaderno",note:"Open the book and use its page controls."},
    {id:"curl",group:"Workbook",name:"Page curl & sound",route:root+"/cuaderno",note:"Turn forward and back; listen and watch the paper."},
    {id:"pencil",group:"Workbook",name:"Pencil, eraser & answers",route:root+"/cuaderno",note:"Test real writing, tracing, wrong and correct answers."},
    {id:"cover",group:"Workbook",name:"Cover & opening",route:root,note:"Open the actual application."},
    ...Array.from({length:24},(_,i)=>({id:"lesson-"+(i+1),group:"Lessons",name:"Lesson "+(i+1),route:root+"/leccion/"+(i+1),note:"Use the lesson navigation."})),
    ...[...Array.from({length:85},(_,i)=>i+1),88,89,90].map(n=>({id:"wb-"+n,group:"Workbook pages",name:"Workbook page "+n,route:root+"/cuaderno",note:"Select printed page "+n+" using the book controls; no direct-page route verified."})),
    {id:"fc",group:"Flip Chart",name:"Teacher Flip Chart",route:root+"/teacher/flipchart",note:"Use the teacher demonstration session."},
    ...Array.from({length:24},(_,i)=>({id:"fc-lesson-"+(i+1),group:"Flip Chart",name:"Present lesson "+(i+1),route:root+"/presentar/"+(i+1),note:"Teacher demo/sign-in may be required."})),
    ...Array.from({length:62},(_,i)=>({id:"fc-sheet-"+(i+1),group:"Flip Chart sheets",name:"Flip Chart sheet "+(i+1),route:root+"/teacher/flipchart",note:"Locate sheet "+(i+1)+" with teacher controls; sheets 1–2 are front matter. Direct sheet navigation is not verified."})),
    ...[["cow-game-m","Cow"],["payaso-chano-ss","Payaso Chano"],["rima-p","Rima"],["palabras-minuto-p","Palabras por minuto"],["mariposas-p","Mariposas"],["completar-palabras","Completar palabras"]].map(([id,name])=>({id,group:"Games",name,route:root+"/juego/"+id,note:"Play through to the end; test replay and sound."})),
    {id:"piano",group:"Games",name:"Piano Hablador",route:root+"/practica",note:"Open practice; Piano availability must be confirmed. No dedicated route verified."},
    ...[["silabas-o","Sílabas O"],["silabas-m","Sílabas M"],["silabas-p","Sílabas P"],["vocal-a","Vocal A"],["fonetica-p","Fonética P"],["dibujos-o","Dibujos O"]].map(([id,name])=>({id,group:"Other registered games",name,route:root+"/juego/"+id,note:"Registered in current source; owner approval not assumed."})),
    {id:"tutor",group:"Tutor",name:"Gretel Tutor",route:root+"/teacher/gretel",note:"Current teacher page is not proof of the unfinished interactive Tutor. Compare a verified candidate when available."},
    {id:"reports",group:"Flip Chart",name:"Teacher reports",route:root+"/teacher/reportes",note:"Demo data only."},
    {id:"print",group:"Flip Chart",name:"Print Workbook",route:root+"/imprimir/all",note:"Inspect print preview; do not print automatically."}
  ];
}
export function lanyItems(){
 return ["Homepage & branding","Product catalog","Product images","Brochure","Sales presentation","English & Spanish","Gretel assistant","Customer inquiries","Ordering & payments","Mobile experience"].map((name,i)=>({id:"lany-"+i,group:"LANY Books",name,route:"/",note:"Navigate to the feature in the current website; do not submit real customer data or payments."}));
}
