import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("landing shows two project cards and gates full lane rows behind explicit selection",()=>{const ui=read("app/director-board.tsx");assert.match(ui,/PROJECTS\.map/);assert.match(ui,/\{active&&<section/);assert.match(ui,/useState<string\|null>\(null\)/);assert.match(ui,/View project/);assert.match(ui,/available\?matching\.length:"—"/);assert.match(ui,/Read-only sync/);assert.match(ui,/href="\/prompts"/);assert.match(ui,/href="\/visualizer"/);assert.match(ui,/aria-expanded=\{showDocs\}/)});
test("home shell has one compact header and leaves theme controls available",()=>{const ui=read("app/hub-shell.tsx"),css=read("app/director-board.css");assert.match(ui,/director-home-shell/);assert.match(ui,/setAppearance/);assert.match(ui,/setPalette/);assert.match(css,/director-home-shell .topbar .mode-switch/);assert.match(css,/grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);assert.match(css,/max-width:700px/)});
