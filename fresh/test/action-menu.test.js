"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const root=path.join(__dirname,".."),read=p=>fs.readFileSync(path.join(root,p),"utf8");
test("JR Action Menu exposes application, channel, legal and preference workspaces",()=>{
 const js=read("public/action-menu.js"),css=read("public/action-menu.css");
 for(const s of ["submit_application","list_my_applications","list_review_queue","review_application","request_channel_connection","list_channel_connections","revoke_channel_connection","save_preferences","list_document_acceptances","Legal and privacy centre","Founder application review","data-jr-action-menu"])assert.ok(js.includes(s),s);
 assert.match(js,/fetch\(mapped\?"\/api\/workspace"/);assert.match(css,/#jrActionFab/);assert.match(css,/#jrActionPanel/);
});
test("production workspace API uses authenticated Supabase workspace function",()=>{
 const s=read("server.js");assert.match(s,/currentUser\(req,res\)/);assert.match(s,/functions\/v1\/jr-workspace-api/);
});
test("external channel requests do not claim provider authorization is complete",()=>{
 const js=read("public/action-menu.js");assert.match(js,/provider authorization required/);assert.match(js,/External channels require provider authorization/);
});
