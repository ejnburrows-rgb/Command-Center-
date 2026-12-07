import test from "node:test";
import assert from "node:assert/strict";
import {branchDisposition,reviewItems,lanyItems} from "../lib/owner-review.mjs";
test("conservative branch dispositions never infer safe deletion from age",()=>{
 const main={name:"main",sha:"a"};
 assert.equal(branchDisposition({name:"old",sha:"b"},main), "Needs comparison");
 assert.equal(branchDisposition({name:"old",sha:"b"},main,{ahead_by:0}), "No unique commits");
 assert.equal(branchDisposition({name:"old",sha:"b"},main,{ahead_by:2}), "Unmerged work — inspect");
 assert.equal(branchDisposition({name:"old",sha:"a"},main,undefined,true), "Unverified");
 assert.equal(branchDisposition({name:"old",sha:"a",protected:true},main), "Protected");
});
test("covers the source-confirmed printed pages, lessons and sheets without reintroducing excluded pages",()=>{
 const items=reviewItems();
 assert.equal(new Set(items.map(x=>x.id)).size,items.length);
 assert.equal(items.filter(x=>x.group==="Workbook pages").length,88);
 assert.equal(items.filter(x=>x.group==="Lessons").length,24);
 assert.equal(items.filter(x=>x.group==="Flip Chart sheets").length,62);
 assert.equal(items.filter(x=>["wb-86","wb-87"].includes(x.id)).length,0);
 assert.equal(items.filter(x=>x.group==="Games").length,7);
 assert.ok(items.find(x=>x.id==="piano").route==="/cartilla/practica");
 assert.equal(lanyItems().length,10);
});
