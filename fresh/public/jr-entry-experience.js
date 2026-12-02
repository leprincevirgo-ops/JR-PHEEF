(function(){
"use strict";
if(document.getElementById("jrEntryExperience"))return;
var previousGateway=document.getElementById("jrInclusiveGateway");if(previousGateway)previousGateway.remove();
var $=function(id){return document.getElementById(id);};
var hero=document.querySelector(".hero");
if(!hero)return;
var pendingText="",pendingCompany="",pendingDeal=false,recognition=null;
var prefs={large:false,contrast:false,reduceMotion:false,speak:false};
try{prefs=Object.assign(prefs,JSON.parse(localStorage.getItem("jr-entry-accessibility-v1")||"{}"));}catch(e){}
var panel=document.createElement("section");
panel.id="jrEntryExperience";panel.className="jr-entry-experience";
panel.setAttribute("aria-labelledby","jrEntryTitle");
panel.innerHTML=
 '<div class="jr-entry-top"><div class="jr-entry-avatar" role="img" aria-label="JR digital assistant avatar"><span>JR</span><i aria-hidden="true"></i></div><div class="jr-entry-welcome"><p class="jr-entry-eyebrow">YOUR CONNECTED WORLD</p><h2 id="jrEntryTitle">Hello. I am JR.</h2><p>Welcome to JR PHEEF. Tell me what you want to accomplish, choose a visual action, or enter a company directly.</p></div></div>'+
 '<div class="jr-entry-compose"><label for="jrEntryRequest">What would you like to do?</label><div class="jr-entry-input-row"><input id="jrEntryRequest" type="text" maxlength="500" autocomplete="off" placeholder="You can write a request here…" aria-describedby="jrEntryStatus"><button id="jrEntrySend" type="button">Continue</button></div><div class="jr-entry-tools"><button id="jrEntrySpeak" type="button" aria-label="Speak your request to JR">🎙 Speak</button><button id="jrEntryRead" type="button" aria-pressed="false">🔊 Read JR replies</button><button id="jrEntryAccessToggle" type="button" aria-expanded="false" aria-controls="jrEntryAccessPanel">Accessibility & communication</button></div><p id="jrEntryStatus" class="jr-entry-status" role="status" aria-live="polite">You can also use the large visual choices below. No speech or typing is required.</p></div>'+
 '<div class="jr-entry-choice-heading"><h3>Choose what you want to do</h3><p>Tap once to tell JR what you need.</p></div>'+
 '<div class="jr-entry-choices" aria-label="Visual ways to get started">'+
 '<button type="button" data-jr-entry-prompt="Help me start, organise or operate a business."><span aria-hidden="true">▦</span><strong>Run a business</strong><small>Start or manage an organisation</small></button>'+
 '<button type="button" data-jr-entry-prompt="Help me connect with people, creators and communities."><span aria-hidden="true">◎</span><strong>Connect with people</strong><small>Discover people and communities</small></button>'+
 '<button type="button" data-jr-entry-prompt="I have a business opportunity or negotiation. Help me set up the right Deal Room."><span aria-hidden="true">◇</span><strong>Work on a deal</strong><small>Suppliers, customers and proposals</small></button>'+
 '<button type="button" data-jr-entry-prompt="Help me learn something or get assistance with an everyday task."><span aria-hidden="true">✦</span><strong>Learn or get help</strong><small>Guidance, research and everyday tasks</small></button>'+
 '<button type="button" data-jr-entry-prompt="Help me manage my personal, family or work priorities."><span aria-hidden="true">⌂</span><strong>Manage my life</strong><small>Plans, goals and responsibilities</small></button>'+
 '<button type="button" data-jr-entry-prompt="Show me the JR PHEEF ecosystem and explain how I can use it."><span aria-hidden="true">✧</span><strong>Explore JR PHEEF</strong><small>Discover all connected spaces</small></button>'+
 '</div>'+
 '<div class="jr-entry-companies"><div class="jr-entry-choice-heading"><h3>Enter a company directly</h3><p>Each company has its own identity and operating environment.</p></div><div class="jr-entry-company-grid">'+
 '<button type="button" data-jr-entry-company="dgbo"><b class="jr-company-dgbo">◇ DGBO</b><small>Strategy · ventures · investment readiness</small></button>'+
 '<button type="button" data-jr-entry-company="family"><b class="jr-company-family">✧ FAMILY</b><small>Financial access · education · family growth</small></button>'+
 '<button type="button" data-jr-entry-company="command"><b class="jr-company-link">↗ JR LINK</b><small>Social world · communities · Deal Room</small></button>'+
 '<button type="button" data-jr-entry-company="turbex"><b class="jr-company-move">➤ JR MOVE</b><small>Mobility · delivery · cargo</small></button>'+
 '<button type="button" data-jr-entry-company="worlds"><b class="jr-company-lab">✦ JR PHEEF LAB</b><small>Research · learning · innovation</small></button>'+
 '<button type="button" data-jr-entry-company="home"><b class="jr-company-core">◎ JR PHEEF</b><small>The connected ecosystem and operations</small></button>'+
 '</div></div>'+
 '<div id="jrEntryAccessPanel" class="jr-entry-access" hidden><h3>Make JR easier to use</h3><p>These settings work with your device accessibility features and can be changed any time.</p>'+
 '<label><input id="jrEntryLarge" type="checkbox"> Larger text and controls</label>'+
 '<label><input id="jrEntryContrast" type="checkbox"> Higher contrast</label>'+
 '<label><input id="jrEntryMotion" type="checkbox"> Reduce movement and animation</label>'+
 '<label><input id="jrEntrySpeakReplies" type="checkbox"> Read JR replies aloud</label>'+
 '<p class="jr-entry-access-note">The buttons support keyboard navigation, screen readers and compatible switch-control devices. You can also use your device's voice access, screen reader or alternative input tools.</p></div>';
hero.append(panel);
var request=$("jrEntryRequest"),status=$("jrEntryStatus");
function announce(message){if(status)status.textContent=message;}
function signedIn(){var w=$("workspace");return !!(w&&!w.hidden);}
function showSignup(){var b=$("startWithJr");if(b)b.click();else{var login=$("openLogin");if(login)login.click();}}
function openCompany(key){
 if(key==="home"||key==="worlds"||key==="jr"||key==="command"){
  var tab=document.querySelector('.workspace-tab[data-view="'+key+'"]');
  if(tab){tab.click();return true;}
 }
 var button=document.querySelector('[data-company-open="'+key+'"]');
 if(button){button.click();return true;}
 return false;
}
function openDealRoom(){
 var command=document.querySelector('.workspace-tab[data-view="command"]');
 if(command)command.click();
 window.setTimeout(function(){
  var tab=document.querySelector('#jrConnectWorkspace [data-connect-tab="deals"]');
  if(tab){tab.click();announce("JR LINK Deal Room is open. Review the room and choose what to do next.");}
  else announce("Open JR LINK in Command Center to access Deal Room. No deal or commitment has been created.");
 },250);
}
function detectDeal(text){
 return /(supplier|customer order|purchase order|quotation|quote|proposal|contract|negotia|partnership terms|business opportunity|deal room|deal with|buy from|sell to|transaction)/i.test(text);
}
function explicitDeal(text){return /(open|go to|start|enter|show|create|set up).{0,35}deal room|deal room.{0,35}(open|start|create|set up)/i.test(text);}
function sendToJR(text){
 text=String(text||"").trim();if(!text)return;
 pendingDeal=explicitDeal(text);
 if(!signedIn()){pendingText=text;announce("Your request is ready. Create an account or log in, and JR will continue with it.");showSignup();return;}
 var jrTab=document.querySelector('.workspace-tab[data-view="jr"]');
 if(jrTab)jrTab.click();
 var field=$("workspacePrompt"),form=$("workspacePromptForm");
 if(!field||!form){announce("Open the JR conversation from your workspace to continue.");return;}
 field.value=text;field.dispatchEvent(new Event("input",{bubbles:true}));
 if(form.requestSubmit)form.requestSubmit();else form.dispatchEvent(new Event("submit",{bubbles:true,cancelable:true}));
 if(pendingDeal){window.setTimeout(openDealRoom,300);}
 else if(detectDeal(text)){announce("JR is handling your request. This may involve a business opportunity; you can open the Deal Room when you are ready.");showDealSuggestion();}
 else {
  var destination="";
  if(/supermarket|business|company|shop|employee|staff|inventory|stock|sales|operations|office|venture|supplier/i.test(text))destination="dgbo";
  else if(/transport|delivery|driver|cargo|move|vehicle|journey|fleet/i.test(text))destination="turbex";
  else if(/family|saving|savings|budget|financial/i.test(text))destination="family";
  else if(/chat|people|community|friend|message|social|follow|creator/i.test(text))destination="command";
  if(destination)window.setTimeout(function(){openCompany(destination);},650);
 }
}
function showDealSuggestion(){
 if($("jrEntryDealSuggestion"))return;
 var note=document.createElement("div");note.id="jrEntryDealSuggestion";note.className="jr-entry-deal-suggestion";
 var p=document.createElement("p");p.textContent="This sounds like a possible business transaction. Would a private Deal Room help keep the discussion, proposals and progress together?";
 var b=document.createElement("button");b.type="button";b.textContent="Open Deal Room";b.addEventListener("click",function(){note.remove();if(signedIn())openDealRoom();else{pendingCompany="command";showSignup();}});
 var dismiss=document.createElement("button");dismiss.type="button";dismiss.className="jr-entry-dismiss";dismiss.textContent="Not now";dismiss.addEventListener("click",function(){note.remove();});
 note.append(p,b,dismiss);panel.querySelector(".jr-entry-compose").append(note);
}
$("jrEntrySend").addEventListener("click",function(){sendToJR(request.value);});
request.addEventListener("keydown",function(event){if(event.key==="Enter"){event.preventDefault();sendToJR(request.value);}});
panel.querySelectorAll("[data-jr-entry-prompt]").forEach(function(button){button.addEventListener("click",function(){sendToJR(button.getAttribute("data-jr-entry-prompt"));});});
panel.querySelectorAll("[data-jr-entry-company]").forEach(function(button){button.addEventListener("click",function(){
 var key=button.getAttribute("data-jr-entry-company");
 if(signedIn()){if(!openCompany(key))announce("That company environment is not available in this account yet.");}
 else{pendingCompany=key;announce("Log in or create an account to enter this company environment.");showSignup();}
});});
function applyPrefs(){
 document.body.classList.toggle("jr-entry-large",!!prefs.large);
 document.body.classList.toggle("jr-entry-contrast",!!prefs.contrast);
 document.body.classList.toggle("jr-entry-reduced-motion",!!prefs.reduceMotion);
 [["jrEntryLarge","large"],["jrEntryContrast","contrast"],["jrEntryMotion","reduceMotion"],["jrEntrySpeakReplies","speak"]].forEach(function(pair){var el=$(pair[0]);if(el)el.checked=!!prefs[pair[1]];});
 try{localStorage.setItem("jr-entry-accessibility-v1",JSON.stringify(prefs));}catch(e){}
}
$("jrEntryAccessToggle").addEventListener("click",function(){
 var box=$("jrEntryAccessPanel"),opening=box.hidden;box.hidden=!opening;
 $("jrEntryAccessToggle").setAttribute("aria-expanded",String(opening));
 if(opening){var first=box.querySelector("input");if(first)first.focus();}
});
[["jrEntryLarge","large"],["jrEntryContrast","contrast"],["jrEntryMotion","reduceMotion"],["jrEntrySpeakReplies","speak"]].forEach(function(pair){
 var el=$(pair[0]);el.addEventListener("change",function(){prefs[pair[1]]=el.checked;applyPrefs();});
});
$("jrEntryRead").addEventListener("click",function(){
 prefs.speak=!prefs.speak;applyPrefs();this.setAttribute("aria-pressed",String(prefs.speak));
 announce(prefs.speak?"JR replies will be read aloud when your browser supports speech.":"Spoken replies are off.");
});
var speakButton=$("jrEntrySpeak");
speakButton.addEventListener("click",function(){
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){announce("Speech recognition is not available in this browser. Use your device's voice access, switch control or the visual choices.");return;}
 if(recognition){try{recognition.abort();}catch(e){}recognition=null;}
 var rec=new SR();recognition=rec;rec.lang=navigator.language||"en-KE";rec.continuous=false;rec.interimResults=true;rec.maxAlternatives=1;
 speakButton.disabled=true;announce("JR is listening. Speak your request; review it before sending.");
 rec.onresult=function(event){var words="";for(var i=event.resultIndex;i<event.results.length;i++)words+=event.results[i][0].transcript;request.value=words;};
 rec.onerror=function(event){announce(event.error==="not-allowed"?"Microphone access was not granted. Use the visual choices or device accessibility controls.":"Voice input stopped. You can use the visual choices or type instead.");};
 rec.onend=function(){recognition=null;speakButton.disabled=false;announce(request.value?"Your words are ready. Review them and select Continue.":"Voice input ended. Choose a visual action or try again.");};
 try{rec.start();}catch(e){recognition=null;speakButton.disabled=false;announce("The microphone could not start. Use another interaction method.");}
});
var reply=$("workspacePromptReply");
if(reply&&window.MutationObserver){
 var observer=new MutationObserver(function(){
  if(!prefs.speak||!reply.textContent.trim()||!("speechSynthesis"in window))return;
  if(reply.dataset.jrSpoken===reply.textContent)return;
  reply.dataset.jrSpoken=reply.textContent;
  window.speechSynthesis.cancel();var utterance=new SpeechSynthesisUtterance(reply.textContent.slice(0,4000));utterance.lang=document.documentElement.lang||"en-KE";window.speechSynthesis.speak(utterance);
 });
 observer.observe(reply,{subtree:true,childList:true,characterData:true});
}
var workspace=$("workspace");
if(workspace&&window.MutationObserver){
 var workspaceObserver=new MutationObserver(function(){
  if(!signedIn())return;
  if(pendingCompany){var key=pendingCompany;pendingCompany="";window.setTimeout(function(){if(!openCompany(key))announce("This company environment is not yet available.");},150);}
  if(pendingText){var text=pendingText;pendingText="";window.setTimeout(function(){sendToJR(text);},200);}
 });
 workspaceObserver.observe(workspace,{attributes:true,attributeFilter:["hidden"]});
}

var signedHome=$("view-home");
if(signedHome&&!$("jrHomeGateway")){
 var homePanel=document.createElement("section");homePanel.id="jrHomeGateway";homePanel.className="jr-entry-experience jr-entry-home";
 homePanel.innerHTML='<div class="jr-entry-top"><div class="jr-entry-avatar" role="img" aria-label="JR digital assistant">JR<i aria-hidden="true"></i></div><div class="jr-entry-welcome"><p class="jr-entry-eyebrow">YOUR EVERYDAY STARTING POINT</p><h2>Welcome back. What shall we make happen?</h2><p>Talk, type or choose a visual action. JR can bring the right workspace forward, or you can open any company directly.</p></div></div><div class="jr-entry-compose"><label for="jrHomeRequest">Ask JR</label><div class="jr-entry-input-row"><input id="jrHomeRequest" type="text" maxlength="500" placeholder="Tell JR what you need…" autocomplete="off"><button type="button" id="jrHomeSend">Continue</button></div><div class="jr-entry-tools"><button type="button" id="jrHomeVoice">🎙 Speak</button><button type="button" id="jrHomeAccess">Accessibility settings</button></div><p id="jrHomeStatus" class="jr-entry-status" role="status" aria-live="polite">You can complete tasks with touch, keyboard, screen reader, switch control or voice access.</p></div><div class="jr-entry-choice-heading"><h3>Or choose a starting point</h3></div><div class="jr-entry-choices"><button type="button" data-jr-home-prompt="Help me run or organise my business."><span>▦</span><strong>Business & work</strong><small>Teams, operations and plans</small></button><button type="button" data-jr-home-prompt="Help me connect with people and communities."><span>◎</span><strong>People & communities</strong><small>JR LINK and Deal Room</small></button><button type="button" data-jr-home-prompt="Help me learn, research or create something."><span>✦</span><strong>Learn & create</strong><small>Ideas, skills and research</small></button></div>';
 signedHome.prepend(homePanel);
 var homeInput=$("jrHomeRequest"),homeStatus=$("jrHomeStatus");
 $("jrHomeSend").addEventListener("click",function(){var value=homeInput.value.trim();if(value)sendToJR(value);});
 homeInput.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();var value=homeInput.value.trim();if(value)sendToJR(value);}});
 homePanel.querySelectorAll("[data-jr-home-prompt]").forEach(function(b){b.addEventListener("click",function(){sendToJR(b.dataset.jrHomePrompt);});});
 $("jrHomeVoice").addEventListener("click",function(){var SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){homeStatus.textContent="Use your device voice access or the visual choices. Voice recognition is unavailable in this browser.";return;}var rec=new SR();rec.lang=navigator.language||"en-KE";rec.interimResults=true;rec.onresult=function(e){var value="";for(var i=e.resultIndex;i<e.results.length;i++)value+=e.results[i][0].transcript;homeInput.value=value;};rec.onerror=function(){homeStatus.textContent="Voice input stopped. Use another interaction method.";};rec.onend=function(){homeStatus.textContent=homeInput.value?"Review your words and select Continue.":"Voice input ended.";};try{rec.start();homeStatus.textContent="Listening. Speak your request."; }catch(e){homeStatus.textContent="Microphone could not start. Use another method."; }});
 $("jrHomeAccess").addEventListener("click",function(){var toggle=$("jrEntryAccessToggle");if(toggle){toggle.click();var panel=$("jrEntryAccessPanel");if(panel){panel.hidden=false;toggle.setAttribute("aria-expanded","true");panel.scrollIntoView({block:"nearest"});}}else{homeStatus.textContent="Use your device accessibility settings, screen reader, magnification or switch controls."; }});
}

applyPrefs();
})();