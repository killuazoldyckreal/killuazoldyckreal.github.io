/* NEON VOID interactions — dependency-free, progressive enhancement */
(() => {
  "use strict";
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = matchMedia("(pointer: coarse)").matches;
  const title = $("#title");
  if (!title) return;

  // Cinematic entrance. The original loader remains a graceful fallback.
  const cinematic = document.createElement("div");
  cinematic.className = "void-loader";
  cinematic.innerHTML = '<div class="void-loader-core"><span>LOADING</span></div>';
  document.body.append(cinematic);
  const dismissLoader = () => { cinematic.classList.add("done"); setTimeout(()=>cinematic.remove(),850); };
  if (document.readyState === "complete") setTimeout(dismissLoader,450);
  else window.addEventListener("load",()=>setTimeout(dismissLoader,450),{once:true});
  setTimeout(dismissLoader,2600);

  // Ambient holographic grid + galaxy canvas.
  const grid=document.createElement("div");grid.className="void-grid";document.body.append(grid);
  const galaxy=document.createElement("div");galaxy.className="void-galaxy";galaxy.innerHTML='<canvas aria-hidden="true"></canvas>';document.body.prepend(galaxy);
  const gc=$("canvas",galaxy),gctx=gc.getContext("2d");let gw=0,gh=0,stars=[];
  const resizeGalaxy=()=>{const d=Math.min(devicePixelRatio||1,1.6);gw=innerWidth;gh=innerHeight;gc.width=gw*d;gc.height=gh*d;gctx.setTransform(d,0,0,d,0,0);stars=Array.from({length:Math.min(150,Math.floor(gw/8))},()=>({x:Math.random()*gw,y:Math.random()*gh,z:.2+Math.random()*.8,r:.3+Math.random()*1.2,p:Math.random()*6.28}));};
  resizeGalaxy();addEventListener("resize",resizeGalaxy);
  let galaxyFrame=0;
  const drawGalaxy=()=>{gctx.clearRect(0,0,gw,gh);stars.forEach(s=>{s.p+=.012*s.z;const a=.18+(Math.sin(s.p)+1)*.24;gctx.fillStyle="rgba(154,143,255,"+a+")";gctx.beginPath();gctx.arc(s.x,s.y,s.r*s.z,0,Math.PI*2);gctx.fill();});if(!reduced)galaxyFrame=requestAnimationFrame(drawGalaxy);};
  if(!reduced)drawGalaxy();else drawGalaxy();

  // Particle orb: canvas-rendered sphere shell with a glowing core.
  const orb=document.createElement("div");orb.className="void-orb";orb.innerHTML='<canvas id="void-particles" aria-hidden="true"></canvas>';title.prepend(orb);
  const pc=$("#void-particles"),pctx=pc.getContext("2d");let pw=0,ph=0,particles=[];
  const resizeOrb=()=>{const d=Math.min(devicePixelRatio||1,1.7);const r=orb.getBoundingClientRect();pw=r.width;ph=r.height;pc.width=pw*d;pc.height=ph*d;pctx.setTransform(d,0,0,d,0,0);particles=Array.from({length:Math.min(620,Math.floor(pw*.95))},(_,i)=>{const a=Math.acos(1-2*(i+.5)/Math.min(620,Math.floor(pw*.95)));const b=Math.PI*(1+Math.sqrt(5))*i;return{x:Math.cos(b)*Math.sin(a),y:Math.cos(a),z:Math.sin(b)*Math.sin(a),phase:Math.random()*6.28};});};
  resizeOrb();addEventListener("resize",resizeOrb);
  let pointer={x:0,y:0},orbFrame=0;
  const drawOrb=(time=0)=>{pctx.clearRect(0,0,pw,ph);const cx=pw/2,cy=ph/2,r=Math.min(pw,ph)*.39,rot=time*.00013;const c=Math.cos(rot),s=Math.sin(rot);const sorted=particles.map(q=>{const x=q.x*c-q.z*s,z=q.x*s+q.z*c;return{x,y:q.y,z};}).sort((a,b)=>a.z-b.z);
    const glow=pctx.createRadialGradient(cx,cy,0,cx,cy,r*1.3);glow.addColorStop(0,"rgba(105,82,255,.19)");glow.addColorStop(.55,"rgba(46,193,255,.07)");glow.addColorStop(1,"rgba(10,10,25,0)");pctx.fillStyle=glow;pctx.fillRect(0,0,pw,ph);
    sorted.forEach(q=>{const depth=(q.z+1)/2;const x=cx+q.x*r+pointer.x*9,y=cy+q.y*r+pointer.y*9;const alpha=.12+depth*.72;const size=.65+depth*1.45;pctx.fillStyle=q.z>.15?"rgba(113,218,255,"+alpha+")":"rgba(158,133,255,"+alpha+")";pctx.beginPath();pctx.arc(x,y,size,0,Math.PI*2);pctx.fill();});
    pctx.strokeStyle="rgba(139,119,255,.16)";pctx.lineWidth=1;pctx.beginPath();pctx.ellipse(cx,cy,r*1.08,r*.32,-.3,0,Math.PI*2);pctx.stroke();
    if(!reduced)orbFrame=requestAnimationFrame(drawOrb);
  };drawOrb();

  // Hero typography and calls to action.
  const eyebrow=document.createElement("div");eyebrow.className="void-eyebrow";eyebrow.textContent="PORTFOLIO / DEVELOPER / CREATIVE MIND";title.insertBefore(eyebrow,title.firstChild.nextSibling);
  const actions=document.createElement("div");actions.className="void-hero-actions";actions.innerHTML='<a href="#other-projects">EXPLORE PROJECTS ↗</a><a href="#void-skills">MY TOOLKIT</a>';title.append(actions);
  const cue=document.createElement("div");cue.className="void-scroll-cue";cue.textContent="SCROLL TO EXPLORE ↓";title.append(cue);
  if(!reduced){addEventListener("pointermove",e=>{pointer.x=(e.clientX/innerWidth-.5)*2;pointer.y=(e.clientY/innerHeight-.5)*2;title.style.setProperty("--hero-x",pointer.x);title.style.setProperty("--hero-y",pointer.y);});}

  // Make existing content glassy and choreograph scroll reveals.
  $$(".section").forEach((section,i)=>{section.classList.add("void-reveal");section.style.transitionDelay=(i%3)*90+"ms";});
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("in-view");revealObserver.unobserve(entry.target);}}),{threshold:.12});
  $$(".void-reveal").forEach(el=>revealObserver.observe(el));
  $$(".section1,.section2,.section4").forEach(el=>el.classList.add("void-glass"));

  // 3D project cards + live previews, loaded only after explicit interaction.
  const previewUrls={
    "Coder Killua":"https://killuazoldyck.is-a.dev/",
    "Password Craft":"https://passwordcraft.netlify.app/"
  };
  $$(".other-projects-container .project").forEach(card=>{
    card.classList.add("void-project-card");
    const name=$("h3",card)?.textContent.trim()||"Project";
    const actions=document.createElement("div");actions.className="void-project-actions";
    const preview=document.createElement("button");preview.type="button";preview.textContent=previewUrls[name]?"LIVE PREVIEW ↗":"SOURCE CODE ↗";
    if(previewUrls[name]){
      const frame=document.createElement("div");frame.className="void-preview";frame.innerHTML='<iframe title="'+name+' live preview" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>';
      preview.addEventListener("click",()=>{const iframe=$("iframe",frame);if(!iframe.src)iframe.src=previewUrls[name];frame.classList.toggle("is-open");preview.textContent=frame.classList.contains("is-open")?"CLOSE PREVIEW":"LIVE PREVIEW ↗";});
      actions.append(preview);card.append(actions,frame);
    }else{
      preview.textContent="OPEN REPOSITORY ↗";preview.addEventListener("click",()=>{const a=$(".redirects a",card);if(a)window.open(a.href,"_blank","noopener");});actions.append(preview);card.append(actions);
    }
    if(!coarse&&!reduced){card.addEventListener("pointermove",e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform="rotateY("+(x*12)+"deg) rotateX("+(-y*10)+"deg) translateY(-5px)";});card.addEventListener("pointerleave",()=>card.style.transform="");}
  });

  // 3D skills constellation.
  const skills=document.createElement("section");skills.id="void-skills";skills.className="void-extra void-reveal";skills.innerHTML='<h2>THE TOOLKIT</h2><p>A growing stack, shaped by curiosity and hands-on building.</p><div class="void-skills">'+[
    ["PYTHON","Automation · Bots"],["JAVASCRIPT","Interactive web"],["HTML / CSS","Frontend craft"],["JAVA","Currently learning"],["GIT","Version control"],["DATABASES","Data foundations"]
  ].map(([a,b])=>'<div class="void-skill void-glass">'+a+'<span>'+b+'</span></div>').join("")+'</div>';
  const projects=$("#other-projects");projects?.before(skills);revealObserver.observe(skills);
  $$(".void-skill").forEach((el)=>{if(!coarse&&!reduced){el.addEventListener("pointermove",e=>{const r=el.getBoundingClientRect();el.style.transform="perspective(500px) rotateX("+((.5-(e.clientY-r.top)/r.height)*16)+"deg) rotateY("+(((e.clientX-r.left)/r.width-.5)*18)+"deg) translateZ(10px)";});el.addEventListener("pointerleave",()=>el.style.transform="");}});

  // Interactive terminal with safe, local commands only.
  const terminal=document.createElement("section");terminal.className="void-extra void-reveal";terminal.id="void-terminal";terminal.innerHTML='<h2>THE VOID TERMINAL</h2><p>Take a tiny tour. Try <code>help</code>, <code>about</code>, <code>skills</code>, <code>projects</code> or <code>clear</code>.</p><div class="void-terminal void-glass"><div class="void-terminal-head"><i></i><i></i><i></i></div><div class="void-terminal-output" aria-live="polite">NEON VOID SYSTEM v1.0\nType "help" to see available commands.</div><form class="void-terminal-form"><label for="void-terminal-input">›</label><input id="void-terminal-input" autocomplete="off" spellcheck="false" aria-label="Terminal command"><button>RUN</button></form></div>';
  skills.after(terminal);revealObserver.observe(terminal);
  const output=$(".void-terminal-output",terminal),form=$(".void-terminal-form",terminal),input=$("#void-terminal-input",terminal);
  const commands={help:"Available: help, about, skills, projects, socials, clear, whoami",about:"A student developer exploring code, creativity and the space between.",skills:"Python · JavaScript · HTML/CSS · Java (learning) · Git · Databases",projects:"Kaya · Telecord · Password Craft · Coder Killua",socials:"GitHub: github.com/killuazoldyckreal · X: @coderkillua",whoami:"CODER KILLUA — curious by default, building by choice."};
  form.addEventListener("submit",e=>{e.preventDefault();const cmd=input.value.trim().toLowerCase();if(!cmd)return;if(cmd==="clear")output.textContent="";else output.textContent+="\n\n› "+cmd+"\n"+(commands[cmd]||"Command not found. Type help to see what works.");input.value="";output.scrollTop=output.scrollHeight;});

  // Magnetic buttons and custom cursor (desktop only).
  const cursor=document.createElement("div");cursor.className="void-cursor";document.body.append(cursor);
  if(!coarse&&!reduced){document.body.classList.add("void-cursor-on");addEventListener("pointermove",e=>{cursor.style.left=e.clientX+"px";cursor.style.top=e.clientY+"px";});$$("button,.void-hero-actions a,.social-a").forEach(el=>{el.addEventListener("pointermove",e=>{const r=el.getBoundingClientRect();el.style.transform="translate("+((e.clientX-r.left-r.width/2)*.09)+"px,"+((e.clientY-r.top-r.height/2)*.12)+"px)";});el.addEventListener("pointerleave",()=>el.style.transform="");});}

  // Command palette: Ctrl/Cmd + K, Escape to close.
  const palette=document.createElement("div");palette.className="void-palette";palette.innerHTML='<div class="void-palette-box"><input type="search" placeholder="Jump to a section or action…" aria-label="Search commands"><div class="void-palette-list"></div></div>';document.body.append(palette);
  const paletteInput=$("input",palette),list=$(".void-palette-list",palette);
  const targets=[["About me",".section1"],["Experience & skills",".section2"],["Toolkit","#void-skills"],["Projects","#other-projects"],["Social handles",".section4"],["Interactive terminal","#void-terminal"],["GitHub profile","https://github.com/killuazoldyckreal"],["Portfolio website","https://killuazoldyck.is-a.dev/"]];
  const renderCommands=(query="")=>{list.innerHTML="";targets.filter(([name])=>name.toLowerCase().includes(query.toLowerCase())).forEach(([name,target])=>{const b=document.createElement("button");b.type="button";b.innerHTML="<span>"+name+"</span><small>↵</small>";b.addEventListener("click",()=>{palette.classList.remove("open");if(target.startsWith("http"))window.open(target,"_blank","noopener");else $(target)?.scrollIntoView({behavior:reduced?"auto":"smooth"});});list.append(b);});};
  renderCommands();$("#void-command")?.remove();const trigger=document.createElement("button");trigger.id="void-command";trigger.innerHTML='⌘ COMMAND <kbd>Ctrl K</kbd>';document.body.append(trigger);
  const openPalette=()=>{palette.classList.add("open");paletteInput.value="";renderCommands();setTimeout(()=>paletteInput.focus(),30);};
  trigger.addEventListener("click",openPalette);palette.addEventListener("click",e=>{if(e.target===palette)palette.classList.remove("open");});paletteInput.addEventListener("input",()=>renderCommands(paletteInput.value));
  addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openPalette();}if(e.key==="Escape")palette.classList.remove("open");});

  // Easter eggs: typed phrase and classic key sequence.
  const toast=document.createElement("div");toast.className="void-easter-toast";document.body.append(toast);let toastTimer;
  const notify=message=>{toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2600);};
  let typed="",konami=[],sequence=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
  addEventListener("keydown",e=>{if(e.key.length===1){typed=(typed+e.key.toLowerCase()).slice(-12);if(typed.endsWith("killua"))notify("⚡ You found the hidden aura. Godspeed, hunter.");}konami.push(e.key);konami=konami.slice(-sequence.length);if(sequence.every((v,i)=>v.toLowerCase()===konami[i]?.toLowerCase())){document.body.classList.toggle("void-super-mode");notify("✦ NEON OVERDRIVE ACTIVATED ✦");}});
  // Optional scroll-based perspective depth, throttled to animation frames.
  let scrollQueued=false;addEventListener("scroll",()=>{if(scrollQueued||reduced)return;scrollQueued=true;requestAnimationFrame(()=>{document.documentElement.style.setProperty("--void-scroll",String(scrollY));scrollQueued=false;});},{passive:true});
})();