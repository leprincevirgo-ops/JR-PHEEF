"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const root=path.resolve(__dirname,"..");
const business=fs.readFileSync(path.join(root,"public","business.js"),"utf8");
const offices=fs.readFileSync(path.join(root,"public","company-offices.js"),"utf8");
const api=fs.readFileSync(path.join(root,"..","supabase","functions","jr-workspace-api","index.ts"),"utf8");
const worker=fs.readFileSync(path.join(root,"public","service-worker.js"),"utf8");
const html=fs.readFileSync(path.join(root,"public","index.html"),"utf8");

test("company operating workspaces are provisioned only through founder-authorized server actions",()=>{
 assert.match(api,/action==="founder_list_company_workspaces"/);
 assert.match(api,/action==="founder_provision_company_workspaces"/);
 assert.match(api,/if\(!isFounder\)return json\(\{ok:false,error:"Not found\."\},404/);
 assert.match(api,/venture_slug/);
});
test("business workspaces support staff, departments and private audit records",()=>{
 for(const action of ["list_business_departments","list_business_staff","list_business_audit","create_business_department","create_business_staff"])assert.ok(api.includes('action==="'+action+'"'),"Missing API action "+action);
 assert.match(api,/status:"pending_verification"/);
 assert.match(api,/people:manage/);
 assert.match(business,/Register staff member/);
 assert.match(business,/Create department/);
 assert.match(business,/Recent company activity/);
 assert.match(business,/moduleSets/);
 assert.match(business,/"jr-move":\["tasks","people","customers","purchasing","finance"\]/);
});
test("company offices open the matching company workspace without exposing founder controls to ordinary members",()=>{
 assert.match(offices,/founder_list_company_workspaces/);
 assert.match(offices,/jr:open-company-workspace/);
 assert.match(business,/jr:open-company-workspace/);
 assert.match(api,/const isFounder=member\.role==="founder"/);
});
test("the offline app shell contains the current company operations assets",()=>{
 assert.match(worker,/CACHE_NAME="jr-pheef-shell-v35"/);
 assert.match(worker,/business\.js\?v=jr-business-ops-v3/);
 assert.match(worker,/company-offices\.js\?v=company-offices-20261201-v5/);
 assert.match(html,/business\.js\?v=jr-business-ops-v3/);
 assert.match(html,/company-offices\.js\?v=company-offices-20261201-v5/);
});
