import * as THREE from "three";
import { profile, projects } from "./data.js";

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const touchDevice = window.matchMedia("(pointer: coarse)").matches;
const canvas = $("#universe");
const toast = $("#toast");
let toastTimer;
function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

// Build all visible portfolio content from the small data module.
$("#year").textContent = new Date().getFullYear();
$("#skill-list").innerHTML = profile.skills.map((skill, i) => `
  <article class="skill-chip" data-skill="${i}">
    <small>${skill.group}</small><strong>${skill.name}</strong><span>${skill.level}</span>
  </article>`).join("");
$("#project-grid").innerHTML = projects.map(project => `
  <article class="project-card" data-project="${project.id}" style="--project-color:${project.color}" tabindex="0" role="button" aria-label="Explore ${project.name}">
    <div class="project-top"><span class="project-number">/ ${project.number}</span><span>CASE FILE · ${project.id.toUpperCase()}</span></div>
    <h3>${project.name}</h3><div class="project-kind">${project.kind}</div>
    <p>${project.description}</p>
    <div class="project-bottom"><div class="tags">${project.stack.map(tag => `<span>${tag}</span>`).join("")}</div><button class="open-project" type="button" tabindex="-1">EXPLORE ↗</button></div>
  </article>`).join("");
$("#contact-links").innerHTML = profile.socials.map(s => `<a href="${s.url}" target="${s.url.startsWith("mailto:") ? "_self" : "_blank"}" rel="noreferrer">${s.label.toUpperCase()} ↗</a>`).join("");

const sections = $$("main section[id]");
$("#section-dots").innerHTML = sections.map((section, i) => `<button type="button" aria-label="Go to ${section.id}" data-target="${section.id}" class="${i===0?"active":""}"></button>`).join("");
$$(".section-dots button").forEach(button => button.addEventListener("click", () => $("#"+button.dataset.target).scrollIntoView({behavior: reducedMotion ? "auto" : "smooth"})));

const modal = $("#project-modal");
function openProject(project) {
  if (!project) return;
  $("#modal-kicker").textContent = "PROJECT / " + project.number + " · " + project.kind.toUpperCase();
  $("#modal-title").textContent = project.name;
  $("#modal-description").textContent = project.description;
  $("#modal-tags").innerHTML = project.stack.map(tag => `<span>${tag}</span>`).join("");
  $("#modal-actions").innerHTML = `<a class="button primary" href="${project.github}" target="_blank" rel="noreferrer">SOURCE CODE ↗</a>${project.live ? `<a class="button" href="${project.live}" target="_blank" rel="noreferrer">LIVE PROJECT ↗</a>` : ""}`;
  modal.classList.add("open");
  $("#modal-close").focus();
}
function closeProject() { modal.classList.remove("open"); }
$("#modal-close").addEventListener("click", closeProject);
modal.addEventListener("click", e => { if (e.target === modal) closeProject(); });
$$(".project-card").forEach(card => {
  const open = () => openProject(projects.find(p => p.id === card.dataset.project));
  card.addEventListener("click", open);
  card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  if (!touchDevice && !reducedMotion) {
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect(), x = (e.clientX-r.left)/r.width-.5, y = (e.clientY-r.top)/r.height-.5;
      card.style.transform = `perspective(900px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-4px)`;
    });
    card.addEventListener("pointerleave", () => card.style.transform = "");
  }
});

// Command palette and local-only terminal.
const palette = $("#palette-backdrop"), paletteInput = $("#palette-input"), paletteResults = $("#palette-results");
const commands = [
  ["Home", "#home"], ["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Contact", "#contact"],
  ["GitHub profile", "https://github.com/killuazoldyckreal"], ["Open terminal", "terminal"]
];
function renderPalette(query = "") {
  paletteResults.innerHTML = "";
  commands.filter(([name]) => name.toLowerCase().includes(query.toLowerCase())).forEach(([name, target]) => {
    const button = document.createElement("button");
    button.innerHTML = `<span>${name}</span><small>↵</small>`;
    button.addEventListener("click", () => {
      palette.classList.remove("open");
      if (target === "terminal") $("#terminal-panel").classList.add("open");
      else if (target.startsWith("#")) $(target)?.scrollIntoView({behavior: reducedMotion ? "auto" : "smooth"});
      else window.open(target, "_blank", "noopener");
    });
    paletteResults.append(button);
  });
}
renderPalette();
paletteInput.addEventListener("input", () => renderPalette(paletteInput.value));
palette.addEventListener("click", e => { if (e.target === palette) palette.classList.remove("open"); });
const terminalPanel = $("#terminal-panel"), terminalOutput = $("#terminal-output"), terminalInput = $("#terminal-input");
$("#terminal-toggle").addEventListener("click", () => terminalPanel.classList.toggle("open"));
$("#terminal-form").addEventListener("submit", e => {
  e.preventDefault();
  const cmd = terminalInput.value.trim().toLowerCase();
  const output = {
    help: "Commands: help, about, skills, projects, socials, whoami, clear",
    about: profile.bio,
    skills: profile.skills.map(s => s.name).join(" · "),
    projects: projects.map(p => p.name).join(" · "),
    socials: profile.socials.map(s => s.label + ": " + s.url).join("\n"),
    whoami: "CODER KILLUA — student developer, creative mind, perpetual learner."
  };
  if (cmd === "clear") terminalOutput.textContent = "";
  else terminalOutput.textContent += `\n\n> ${cmd}\n${output[cmd] || "Unknown command. Type help."}`;
  terminalInput.value = "";
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
});

// Active section state, scroll progress and motion preference.
const progressFill = $("#progress-fill");
let scrollProgress = 0;
function updateScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  scrollProgress = max > 0 ? scrollY / max : 0;
  progressFill.style.width = (scrollProgress * 100) + "%";
}
addEventListener("scroll", updateScroll, {passive:true});
addEventListener("resize", updateScroll);
updateScroll();
const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  $$(".section-dots button").forEach(b => b.classList.toggle("active", b.dataset.target === entry.target.id));
  $$(".nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
}), {threshold:.42});
sections.forEach(section => sectionObserver.observe(section));
$("#motion-toggle").addEventListener("click", e => {
  const off = document.body.classList.toggle("motion-off");
  e.currentTarget.textContent = off ? "MOTION: OFF" : "MOTION: ON";
  e.currentTarget.setAttribute("aria-pressed", String(off));
  notify(off ? "Motion effects paused." : "Motion effects resumed.");
});

// Three.js scene: a procedural spiral galaxy, orbiting skill nodes and spatial project panels.
let renderer, scene, camera, world, raycaster, pointer, interactive = [], projectMeshes = [], skillMeshes = [];
let clock, animationFrame, dragging = false, lastPointer = {x:0,y:0}, dragDelta = {x:0,y:0};
let sceneReady = false;
const canRender = !!window.WebGLRenderingContext;
try {
  if (!canRender) throw new Error("WebGL is unavailable");
  renderer = new THREE.WebGLRenderer({canvas, antialias: !touchDevice, alpha: true, powerPreference:"high-performance"});
  renderer.setPixelRatio(Math.min(devicePixelRatio, touchDevice ? 1.35 : 1.8));
  renderer.setSize(innerWidth, innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x070810, .012);
  camera = new THREE.PerspectiveCamera(48, innerWidth/innerHeight, .1, 180);
  camera.position.set(0, 1, 22);
  world = new THREE.Group();
  scene.add(world);
  scene.add(new THREE.AmbientLight(0x8a83bb, 1.1));
  const keyLight = new THREE.PointLight(0x8e74ff, 85, 60); keyLight.position.set(4, 5, 8); scene.add(keyLight);
  const cyanLight = new THREE.PointLight(0x51d9f1, 65, 45); cyanLight.position.set(-8, -3, -10); scene.add(cyanLight);
  raycaster = new THREE.Raycaster();
  pointer = new THREE.Vector2();
  clock = new THREE.Clock();

  // Galaxy: logarithmic spiral arms with a bright central bulge.
  const lowPower = touchDevice || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
  const count = reducedMotion ? 1800 : lowPower ? 4200 : 9200;
  const positions = new Float32Array(count*3), colors = new Float32Array(count*3), sizes = new Float32Array(count);
  const colorInner = new THREE.Color("#fff0d5"), colorMid = new THREE.Color("#a78bfa"), colorOuter = new THREE.Color("#55d8ee");
  for (let i=0;i<count;i++) {
    const radius = Math.pow(Math.random(), .58)*10.5;
    const arm = i%4;
    const angle = arm*Math.PI/2 + radius*.62 + (Math.random()-.5)*.48;
    const spread = (Math.random()-.5)*(.22+radius*.045);
    positions[i*3] = Math.cos(angle+spread)*radius;
    positions[i*3+1] = (Math.random()-.5)*(.15+radius*.09);
    positions[i*3+2] = Math.sin(angle+spread)*radius*.52 + 4;
    const t = radius/10.5;
    const c = colorInner.clone().lerp(colorMid,t*.8).lerp(colorOuter,Math.max(0,(t-.48)*.8));
    colors[i*3]=c.r; colors[i*3+1]=c.g; colors[i*3+2]=c.b;
    sizes[i]=.55+Math.random()*1.7;
  }
  const galaxyGeometry = new THREE.BufferGeometry();
  galaxyGeometry.setAttribute("position",new THREE.BufferAttribute(positions,3));
  galaxyGeometry.setAttribute("color",new THREE.BufferAttribute(colors,3));
  const galaxyMaterial = new THREE.PointsMaterial({size:.055,vertexColors:true,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false,sizeAttenuation:true});
  const galaxy = new THREE.Points(galaxyGeometry,galaxyMaterial);
  world.add(galaxy);

  // Deep-field star points.
  const starCount = lowPower ? 500 : 1200, starPos = new Float32Array(starCount*3);
  for(let i=0;i<starCount;i++){starPos[i*3]=(Math.random()-.5)*70;starPos[i*3+1]=(Math.random()-.5)*38;starPos[i*3+2]=Math.random()*-42-4;}
  const starGeo = new THREE.BufferGeometry();starGeo.setAttribute("position",new THREE.BufferAttribute(starPos,3));
  const starField = new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xc9c4ff,size:.035,transparent:true,opacity:.65}));
  world.add(starField);

  // Luminous central planet and orbital rings.
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.48,5),new THREE.MeshStandardMaterial({color:0x41327e,emissive:0x3c1e87,emissiveIntensity:1.35,metalness:.45,roughness:.25}));
  core.position.set(0,0,7);world.add(core);
  const coreGlow = new THREE.Mesh(new THREE.SphereGeometry(2.15,32,32),new THREE.MeshBasicMaterial({color:0x7754ff,transparent:true,opacity:.09,side:THREE.BackSide}));
  coreGlow.position.copy(core.position);world.add(coreGlow);
  for(let i=0;i<3;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(2.15+i*.38,.012,8,160),new THREE.MeshBasicMaterial({color:i===1?0x66e5f0:0x9d82ff,transparent:true,opacity:.55-i*.1}));ring.position.copy(core.position);ring.rotation.x=.95+i*.24;ring.rotation.y=.18*i;world.add(ring);}

  // Skill constellation: each sphere is independently raycastable.
  profile.skills.forEach((skill,i)=>{
    const angle=i/profile.skills.length*Math.PI*2;
    const material=new THREE.MeshStandardMaterial({color:i%2?0x59dbe8:0x9a7cff,emissive:i%2?0x155d71:0x39206f,emissiveIntensity:1.15,metalness:.4,roughness:.22});
    const mesh=new THREE.Mesh(new THREE.IcosahedronGeometry(.27+(i%3)*.055,2),material);
    mesh.position.set(Math.cos(angle)*3.2,Math.sin(angle)*1.75,-3.8+(i%2)*.55);
    mesh.userData={kind:"skill",index:i,base:mesh.position.clone()};
    const halo=new THREE.Mesh(new THREE.TorusGeometry(.42,.009,6,48),new THREE.MeshBasicMaterial({color:i%2?0x66e5f0:0xb49cff,transparent:true,opacity:.55}));
    halo.position.copy(mesh.position);halo.rotation.x=.8;world.add(halo);
    world.add(mesh);skillMeshes.push(mesh);interactive.push(mesh);
  });

  // Textured floating 3D project panels.
  function makeProjectTexture(project){
    const c=document.createElement("canvas");c.width=900;c.height=620;
    const ctx=c.getContext("2d");
    const grad=ctx.createLinearGradient(0,0,900,620);grad.addColorStop(0,"#17172e");grad.addColorStop(1,"#090d1b");
    ctx.fillStyle=grad;ctx.fillRect(0,0,900,620);
    ctx.strokeStyle=project.color+"99";ctx.lineWidth=3;ctx.strokeRect(22,22,856,576);
    ctx.fillStyle=project.color;ctx.font="22px monospace";ctx.fillText("KILLUA / PROJECT "+project.number,58,86);
    ctx.fillStyle="#f6f2ff";ctx.font="bold 76px sans-serif";ctx.fillText(project.name,58,245);
    ctx.fillStyle="#a9a6c1";ctx.font="26px monospace";ctx.fillText(project.kind.toUpperCase(),60,302);
    ctx.fillStyle=project.color;ctx.fillRect(60,360,100,4);
    ctx.fillStyle="#aaa8c0";ctx.font="24px sans-serif";ctx.fillText(project.stack.join("  /  "),60,425);
    ctx.fillStyle="#77758f";ctx.font="20px monospace";ctx.fillText("SELECT TO INSPECT  ↗",60,545);
    const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;return texture;
  }
  projects.forEach((project,i)=>{
    const group=new THREE.Group();
    const panel=new THREE.Mesh(new THREE.PlaneGeometry(3.45,2.38),new THREE.MeshBasicMaterial({map:makeProjectTexture(project),transparent:true,side:THREE.DoubleSide}));
    const frame=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(3.5,2.43)),new THREE.LineBasicMaterial({color:new THREE.Color(project.color),transparent:true,opacity:.8}));
    group.add(panel,frame);
    const angle=(i-(projects.length-1)/2)*.24;
    group.position.set((i-1.5)*3.75,Math.sin(i*1.5)*.45,-13-Math.abs(i-1.5)*.35);
    group.rotation.y=angle;group.userData={kind:"project",index:i,base:group.position.clone()};
    world.add(group);projectMeshes.push(group);interactive.push(panel);
    panel.userData=group.userData;
  });

  // Decorative floating wireframe geometry.
  for(let i=0;i<18;i++){
    const geo=i%2?new THREE.OctahedronGeometry(.12+Math.random()*.18,0):new THREE.TetrahedronGeometry(.16+Math.random()*.16);
    const mesh=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:i%3?0x8b78e8:0x65dce9,wireframe:true,transparent:true,opacity:.35}));
    mesh.position.set((Math.random()-.5)*17,(Math.random()-.5)*9,Math.random()*-27-2);
    mesh.userData.floatSeed=Math.random()*6.28;mesh.userData.baseY=mesh.position.y;world.add(mesh);
  }
  sceneReady=true;
} catch(error) {
  console.warn("3D scene could not initialize:",error);
  document.body.classList.add("scene-fallback");
  canvas.style.display="none";
}

let targetRotation={x:0,y:0},currentRotation={x:0,y:0},hovered=null;
const smooth=(a,b,t)=>a+(b-a)*t;
function setPointer(event){
  const rect=canvas.getBoundingClientRect();
  pointer.x=((event.clientX-rect.left)/rect.width)*2-1;
  pointer.y=-((event.clientY-rect.top)/rect.height)*2+1;
}
function pick(event){
  if(!sceneReady||dragging)return;
  setPointer(event);raycaster.setFromCamera(pointer,camera);
  const hits=raycaster.intersectObjects(interactive,false);
  const hit=hits[0]?.object||null;
  if(hovered!==hit){
    if(hovered?.material?.emissive)hovered.material.emissiveIntensity=1.15;
    hovered=hit;
    if(hovered?.material?.emissive)hovered.material.emissiveIntensity=2.2;
    canvas.style.cursor=hovered?"pointer":"grab";
    $("#cursor").classList.toggle("hover",!!hovered);
  }
}
canvas.addEventListener("pointerdown",e=>{dragging=true;lastPointer={x:e.clientX,y:e.clientY};dragDelta={x:0,y:0};canvas.setPointerCapture?.(e.pointerId);});
canvas.addEventListener("pointermove",e=>{
  if(dragging){dragDelta.x+=e.clientX-lastPointer.x;dragDelta.y+=e.clientY-lastPointer.y;targetRotation.y+= (e.clientX-lastPointer.x)*.003;targetRotation.x+=(e.clientY-lastPointer.y)*.002;lastPointer={x:e.clientX,y:e.clientY};}
  else pick(e);
});
canvas.addEventListener("pointerup",e=>{
  const wasDrag=Math.abs(dragDelta.x)+Math.abs(dragDelta.y)>8;dragging=false;
  if(!wasDrag&&sceneReady){setPointer(e);raycaster.setFromCamera(pointer,camera);const hit=raycaster.intersectObjects(interactive,false)[0]?.object;if(hit?.userData.kind==="project")openProject(projects[hit.userData.index]);if(hit?.userData.kind==="skill"){const skill=profile.skills[hit.userData.index];notify(skill.name+" / "+skill.level);}}
});
canvas.addEventListener("pointercancel",()=>dragging=false);
canvas.addEventListener("pointerleave",()=>{if(!dragging){hovered=null;canvas.style.cursor="grab";}});
let cursorX=-100,cursorY=-100;
if(!touchDevice){document.body.classList.add("has-pointer");addEventListener("pointermove",e=>{cursorX=e.clientX;cursorY=e.clientY;$("#cursor").style.left=cursorX+"px";$("#cursor").style.top=cursorY+"px";});$$("a,button,.project-card").forEach(el=>{el.addEventListener("pointerenter",()=>$("#cursor").classList.add("hover"));el.addEventListener("pointerleave",()=>$("#cursor").classList.remove("hover"));});}

function animate(){
  animationFrame=requestAnimationFrame(animate);
  if(!sceneReady||!renderer)return;
  const time=clock.getElapsedTime();
  const sceneZ=9-scrollProgress*31;
  const motionOn=!reducedMotion&&!document.body.classList.contains("motion-off");
  camera.position.x=smooth(camera.position.x,(motionOn?Math.sin(time*.14)*.45:0)+targetRotation.y*.5,.035);
  camera.position.y=smooth(camera.position.y,1+(motionOn?Math.sin(time*.22)*.25:0)-targetRotation.x*.4,.035);
  camera.position.z=smooth(camera.position.z,sceneZ+13,.045);
  camera.lookAt(targetRotation.y*.45,targetRotation.x*.35,sceneZ);
  currentRotation.x=smooth(currentRotation.x,targetRotation.x,.04);
  currentRotation.y=smooth(currentRotation.y,targetRotation.y,.04);
  world.rotation.x=currentRotation.x*.22;
  world.rotation.y=currentRotation.y*.22+(motionOn?time*.018:0);
  if(motionOn){
    galaxy.rotation.z=time*.012;
    core.rotation.y=time*.18;core.rotation.x=time*.08;
    skillMeshes.forEach((mesh,i)=>{const b=mesh.userData.base;mesh.position.y=b.y+Math.sin(time*1.2+i)*.16;mesh.rotation.x=time*.4+i;mesh.rotation.y=time*.5+i*.4;});
    projectMeshes.forEach((mesh,i)=>{mesh.position.y=mesh.userData.base.y+Math.sin(time*.8+i)*.12;mesh.rotation.z=Math.sin(time*.35+i)*.035;});
    world.children.forEach(child=>{if(child.userData.floatSeed!==undefined){child.rotation.x=time*.2+child.userData.floatSeed;child.rotation.y=time*.15;child.position.y=child.userData.baseY+Math.sin(time*.7+child.userData.floatSeed)*.12;}});
  }
  renderer.render(scene,camera);
}
if(sceneReady){animate();}

addEventListener("resize",()=>{
  if(!renderer||!camera)return;
  camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(devicePixelRatio,touchDevice?1.35:1.8));renderer.setSize(innerWidth,innerHeight);
});

// Keyboard shortcuts and a couple of small secrets.
let typed="",konami=[],sequence=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
addEventListener("keydown",e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();palette.classList.add("open");paletteInput.value="";renderPalette();paletteInput.focus();}
  if(e.key==="Escape"){palette.classList.remove("open");closeProject();terminalPanel.classList.remove("open");}
  if(e.key.length===1){typed=(typed+e.key.toLowerCase()).slice(-10);if(typed.endsWith("killua"))notify("⚡ ZOLDYCK AURA UNLOCKED. Nice reflexes.");}
  konami.push(e.key);konami=konami.slice(-sequence.length);
  if(sequence.every((key,i)=>key.toLowerCase()===konami[i]?.toLowerCase())){document.body.classList.toggle("motion-off");notify("✦ SECRET OVERDRIVE UNLOCKED ✦");}
});
$("#loader").classList.add("done");
setTimeout(()=>$("#loader").remove(),850);
