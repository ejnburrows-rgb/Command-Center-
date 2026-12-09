import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const page=readFileSync(new URL("../app/owner-review/page.tsx",import.meta.url),"utf8");
const api=readFileSync(new URL("../app/api/owner-review/route.ts",import.meta.url),"utf8");
test("owner review exposes all registered game identifiers and excludes missing pages",()=>{
 for(const id of ["cow-game-m","payaso-chano-ss","rima-p","palabras-minuto-p","mariposas-p","completar-palabras","silabas-o","silabas-m","silabas-p","vocal-a","fonetica-p","dibujos-o"])assert.ok(page.includes(id));
 assert.match(page,/p!==86&&p!==87/);
 assert.match(page,/length:62/);
 assert.match(page,/length:24/);
});
test("review decisions are explicitly local and do not perform repository writes",()=>{
 assert.match(page,/nbo-review-local-v1/);
 assert.match(page,/do not authorize a merge/);
 assert.doesNotMatch(api,/export async function (POST|DELETE|PUT|PATCH)/);
 assert.match(api,/shaPattern/);
 assert.match(api,/allPages<Ref>/);
});
test("current preview absence and uncertain branch comparisons are disclosed",()=>{
 assert.match(page,/WAITING: exact current preview/);
 assert.match(page,/Unresolved — preserve/);
 assert.match(page,/Same revision — cleanup candidate/);
 assert.match(page,/No cleanup conclusion/);
});
