"use strict";
(()=> {
 const mount=()=>{
  const workspace=document.getElementById("workspace");
  const nav=workspace?.querySelector(":scope > .workspace-nav");
  if(!workspace||!nav||document.getElementById("commandCenterShell"))return;
  const shell=document.createElement("section");
  shell.id="commandCenterShell";
  shell.className="command-center-shell";
  shell.setAttribute("aria-label","Command Center");
  const heading=document.createElement("div");
  heading.className="command-center-shell-heading";
  heading.innerHTML='<p class="eyebrow">YOUR COMMAND CENTER</p><h2>Everything you need, together.</h2><p>Move between your home, spaces, JR and personal operations without leaving your workspace.</p>';
  const welcome=workspace.querySelector(":scope > .workspace-welcome");
  const daily=workspace.querySelector(":scope > .jr-daily-welcome");
  shell.append(heading);
  if(welcome)shell.append(welcome);
  if(daily)shell.append(daily);
  shell.append(nav);
  const views=[...workspace.querySelectorAll(":scope > .workspace-view")];
  workspace.insertBefore(shell,workspace.firstChild);
  shell.append(...views);
  const spaces=nav.querySelector('[data-view="worlds"]');
  if(spaces)spaces.textContent="SPACES";
  nav.setAttribute("aria-label","Command Center destinations");
  const home=workspace.querySelector("#view-home");
  const worlds=workspace.querySelector("#view-worlds");
  if(home){const label=home.querySelector(".section-heading .eyebrow");if(label)label.textContent="YOUR HOME";}
  if(worlds){
   const intro=worlds.querySelector(".worlds-intro .eyebrow");if(intro)intro.textContent="SPACES · DISCOVER & BUILD";
   const title=worlds.querySelector(".worlds-intro h2");if(title)title.textContent="Explore your spaces";
   const copy=worlds.querySelector(".worlds-intro .view-copy");if(copy)copy.textContent="Explore the people, services, communities, businesses and projects you belong to or want to create.";
   const own=worlds.querySelector(".worlds-section-head h3");if(own)own.textContent="Your spaces";
   const create=worlds.querySelector(".world-create h3");if(create)create.textContent="What would you like to create?";
  }
  const command=workspace.querySelector("#view-command");
  if(command){const label=command.querySelector(":scope > .eyebrow");if(label)label.textContent="YOUR PROFILE & CONNECTIONS";}
  shell.dataset.ready="true";
 };
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})();