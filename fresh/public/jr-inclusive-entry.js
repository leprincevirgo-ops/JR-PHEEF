"use strict";
(()=> {
 const $=s=>document.querySelector(s);
 const root=document.querySelector(".hero");
 if(!root||document.getElementById("jrInclusiveGateway"))return;
 const gateway=document.createElement("section");
 gateway.id="jrInclusiveGateway";gateway.className="jr-inclusive-gateway";
 gateway.setAttribute("aria-labelledby","jrGatewayTitle");
 gateway.innerHTML=`
  <div class="jr-gateway-head">
   <div><p class="eyebrow">YOUR ENTRY TO THE ECOSYSTEM</p><h2 id="jrGatewayTitle">Welcome. What would you like to do?</h2>
   <p class="jr-gateway-copy">Choose a picture, speak, type, or use your device's accessibility controls. You never have to use only one way.</p></div>
   <div class="jr-gateway-avatar" role="img" aria-label="JR assistant">JR</div>
  </div>
  <div class="jr-gateway-controls" aria-label="Ways to interact with JR">
   <button type="button" data-jr-mode="voice"><span aria-hidden="true">🎙️</span><span>Speak</span></button>
   <button type="button" data-jr-mode="text"><span aria-hidden="true">⌨️</span><span>Type</span></button>
   <button type="button" data-jr-mode="choices"><span aria-hidden="true">☝️</span><span>Choose</span></button>
   <button type="button" data-jr-speak><span aria-hidden="true">🔊</span><span>Read welcome</span></button>
  </div>
  <div class="jr-gateway-compose" id="jrGatewayCompose" hidden>
   <label for="jrGatewayInput">Tell JR what you need</label>
   <div><input id="jrGatewayInput" maxlength="500" autocomplete="off" placeholder="For example: help me run a supermarket"><button type="button" id="jrGatewaySend">Continue</button></div>
  </div>
  <div class="jr-gateway-choices" id="jrGatewayChoices" aria-label="Choose what you want to do">
   <button type="button" data-jr-go="business"><span aria-hidden="true">🏪</span><strong>Run a business</strong><small>Work, teams and operations</small></button>
   <button type="button" data-jr-go="connect"><span aria-hidden="true">💬</span><strong>Connect with people</strong><small>Chats and communities</small></button>
   <button type="button" data-jr-go="deal"><span aria-hidden="true">🤝</span><strong>Work on a deal</strong><small>Proposals and negotiations</small></button>
   <button type="button" data-jr-go="move"><span aria-hidden="true">🚚</span><strong>Move or deliver</strong><small>Transport and logistics</small></button>
   <button type="button" data-jr-go="family"><span aria-hidden="true">🏡</span><strong>Family and finances</strong><small>Family goals and financial access</small></button>
   <button type="button" data-jr-go="learn"><span aria-hidden="true">📚</span><strong>Learn or create</strong><small>Ideas, knowledge and creativity</small></button>
   <button type="button" data-jr-go="help"><span aria-hidden="true">🧭</span><strong>I'm not sure</strong><small>Guide me step by step</small></button>
  </div>
  <p class="jr-gateway-status" id="jrGatewayStatus" role="status" aria-live="polite">You can use a mouse, touch, keyboard, screen reader, switch control or other assistive technology.</p>
  <div class="jr-gateway-companies" aria-label="JR PHEEF companies">
   <span>Explore the companies</span>
   <button type="button" data-jr-company="dgbo">DGBO</button><button type="button" data-jr-company="family">FAMILY</button><button type="button" data-jr-company="command">JR LINK</button><button type="button" data-jr-company="turbex">JR MOVE</button><button type="button" data-jr-company="jr">JR PHEEF</button>
  </div>`;
 root.append(gateway);
 const status=$("#jrGatewayStatus"),choices=$("#jrGatewayChoices"),compose=$("#jrGatewayCompose"),input=$("#jrGatewayInput");
 const say=value=>{status.textContent=value;};
 function signedIn(){return !!($("#workspace")&&!$("#workspace").hidden);}
 function enterCompany(key){
  if(!signedIn()){say("Please log in or create an account to enter this company workspace.");$("#openLogin")?.click();return;}
  const company=document.querySelector('[data-company-open="'+key+'"]');
  if(company){company.click();return;}
  const view=key==="jr"?"jr":key==="command"?"command":key;
  const tab=document.querySelector('.workspace-tab[data-view="'+view+'"]');
  if(tab){tab.click();return;}
  say("That workspace is not available in this account yet.");
 }
 function routeIntent(raw){
  const s=String(raw||"").toLowerCase();
  if(!s.trim()){say("Choose an option or enter a short description.");return;}
  if(/deal|negotia|proposal|contract|supplier agreement|business agreement|quotation/.test(s)){
   enterCompany("command");
   say("JR LINK is the place for this. Open the Deal Room when you are ready to invite the other party. JR will help organise the discussion; agreements and payments still require the appropriate human approval.");
  } else if(/supermarket|business|company|shop|employee|staff|inventory|stock|sales|operations|office|venture/.test(s)){enterCompany("dgbo");say("Opening the business environment. Tell JR what you want to organise first.");}
  else if(/transport|delivery|driver|cargo|move|vehicle|journey|fleet/.test(s)){enterCompany("turbex");say("Opening JR MOVE for transport and logistics.");}
  else if(/family|saving|savings|money|budget|financial/.test(s)){enterCompany("family");say("Opening FAMILY. Financial actions remain subject to their own permissions and safeguards.");}
  else if(/chat|people|community|friend|message|social|follow|creator/.test(s)){enterCompany("command");say("Opening JR LINK for communication and communities.");}
  else if(/learn|study|research|create|idea|design|teach/.test(s)){enterCompany("jr");say("Opening JR. You can explore the idea through conversation or accessible choices.");}
  else {enterCompany("jr");say("JR can help work this out with you. Choose a topic or use the conversation area.");}
 }
 $("#jrGatewaySend").addEventListener("click",()=>routeIntent(input.value));
 input.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();routeIntent(input.value);}});
 gateway.querySelectorAll("[data-jr-mode]").forEach(button=>button.addEventListener("click",()=>{
  const mode=button.dataset.jrMode;
  if(mode==="text"){compose.hidden=false;input.focus();say("Text mode selected. Type a short request and choose Continue.");}
  if(mode==="choices"){choices.hidden=false;choices.scrollIntoView({block:"nearest",behavior:"smooth"});say("Choose a picture or label. Each choice opens the related environment.");}
  if(mode==="voice"){
   const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
   if(!SR){say("Voice input is not supported by this browser. Use Choose, Type, or your device's speech-accessibility tools.");return;}
   const rec=new SR();rec.lang=navigator.language||"en";rec.interimResults=false;rec.maxAlternatives=1;
   say("Listening. Speak when you are ready.");
   rec.onresult=e=>{const value=e.results?.[0]?.[0]?.transcript||"";input.value=value;compose.hidden=false;say("I heard: "+value+". Review it, then select Continue.");};
   rec.onerror=()=>say("Voice input did not start. You can choose another interaction method.");
   rec.onend=()=>{};try{rec.start();}catch{say("Voice input is unavailable right now. Please use another method.");}
  }
 }));
 gateway.querySelector("[data-jr-speak]").addEventListener("click",()=>{
  if(!("speechSynthesis" in window)){say("Spoken output is not supported here. Your device screen reader can read this page.");return;}
  window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance("Welcome to Junior Pheef. Choose a picture, speak, type, or use your device accessibility controls. What would you like to do?");utterance.lang=navigator.language||"en";window.speechSynthesis.speak(utterance);
 });
 gateway.querySelectorAll("[data-jr-go]").forEach(button=>button.addEventListener("click",()=>routeIntent(({business:"Help me run a business",connect:"Connect with people",deal:"I want to work on a deal",move:"I need transport or delivery",family:"Help with family and finances",learn:"I want to learn or create",help:"I need help choosing"})[button.dataset.jrGo])));
 gateway.querySelectorAll("[data-jr-company]").forEach(button=>button.addEventListener("click",()=>enterCompany(button.dataset.jrCompany)));
 const companyGrid=document.querySelector("#view-home .company-directory");
 if(companyGrid){const note=document.createElement("p");note.className="jr-workspace-assistant-note";note.textContent="You can always return to JR for voice, text or visual guidance. Company spaces remain directly accessible.";companyGrid.before(note);}
})();
