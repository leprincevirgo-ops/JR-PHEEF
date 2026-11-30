"use strict";
const fs=require("node:fs");
const html=fs.readFileSync("fresh/public/index.html","utf8");
const shell=fs.readFileSync("fresh/public/command-center-shell.js","utf8");
const css=fs.readFileSync("fresh/public/command-center-shell.css","utf8");
const app=fs.readFileSync("fresh/public/app.js","utf8");
const checks=[
 ["shell script loaded",html.includes("/command-center-shell.js?v=")],
 ["shell stylesheet loaded",html.includes("/command-center-shell.css?v=")],
 ["Home destination retained",html.includes('id="view-home"')],
 ["Spaces destination retained",html.includes('id="view-worlds"')],
 ["JR destination retained",html.includes('id="view-jr"')],
 ["Command Center destination retained",html.includes('id="view-command"')],
 ["destinations grouped in one shell",shell.includes("commandCenterShell")&&shell.includes('workspace.append(...views)')],
 ["Spaces replaces Worlds in navigation",shell.includes('spaces.textContent="SPACES"')],
 ["navigation remains accessible",shell.includes('setAttribute("aria-label","Command Center destinations")')],
 ["existing workspace navigation handler retained",app.includes('document.querySelectorAll(".workspace-tab").forEach(button=>button.addEventListener("click"')],
 ["mobile shell styling present",css.includes("@media(max-width:700px)")]
];
let failed=0;
for(const [name,ok] of checks){process.stdout.write((ok?"PASS ":"FAIL ")+name+"\n");if(!ok)failed++;}
if(failed)process.exitCode=1;
else process.stdout.write("Unified Command Center static checks passed: "+checks.length+" checks.\n");
