// Wave Elements app.js - V1 foundation. Patch/append later, do not rewrite whole file.
(function(){
"use strict";
const $ = id => document.getElementById(id);
const board=$("board"), statusLine=$("statusLine"), searchInput=$("searchInput");
let colorMode="family", lifeFilter="all", tempC=25, selected=null;

function stateAt(el,t){
  if(el.melt===null || el.boil===null) return "solid";
  if(t < el.melt) return "solid";
  if(t < el.boil) return "liquid";
  return "gas";
}
function tileColor(el){ return colorMode==="real" ? el.realColor : el.color; }

function renderBoard(){
  board.innerHTML="";
  // placeholders for La / Ac in main board
  [["57-71",3,6],["89-103",3,7]].forEach(([label,x,y])=>{
    const d=document.createElement("div");
    d.className="familyLabel"; d.textContent=label;
    d.style.gridColumn=x; d.style.gridRow=y; board.appendChild(d);
  });
  ELEMENTS.forEach(el=>{
    const b=document.createElement("button");
    b.type="button"; b.className="tile"; b.dataset.symbol=el.symbol;
    b.style.gridColumn=el.x; b.style.gridRow=el.y;
    b.style.setProperty("--c", tileColor(el));
    b.dataset.state=stateAt(el,tempC);
    b.setAttribute("aria-label", `${el.name}, element ${el.number}`);
    b.innerHTML=`<span class="stateDot"></span><span class="num">${el.number}</span><span class="sym">${el.symbol}</span><span class="name">${el.name}</span>`;
    b.addEventListener("pointermove",e=>{
      const r=b.getBoundingClientRect();
      b.style.setProperty("--mx", ((e.clientX-r.left)/r.width*100)+"%");
      b.style.setProperty("--my", ((e.clientY-r.top)/r.height*100)+"%");
    });
    b.addEventListener("click",()=>openDetail(el));
    board.appendChild(b);
  });
  applyFilters();
}

function applyFilters(){
  const q=(searchInput.value||"").trim().toLowerCase();
  let shown=0;
  document.querySelectorAll(".tile").forEach(tile=>{
    const el=ELEMENTS.find(e=>e.symbol===tile.dataset.symbol);
    const matchQ=!q || el.name.toLowerCase().includes(q) || el.symbol.toLowerCase()===q || String(el.number)===q;
    const matchLife=lifeFilter==="all" || el.life.includes(lifeFilter);
    const show=matchQ && matchLife;
    tile.classList.toggle("dim",!show);
    tile.dataset.state=stateAt(el,tempC);
    tile.style.setProperty("--c",tileColor(el));
    if(show) shown++;
  });
  statusLine.textContent=`${shown} of 118 elements lit · ${tempC}°C · ${colorMode==="real"?"Real colour":"Family colour"}`;
}

function spectral(el){
  // Deterministic fingerprint from atomic number. Placeholder until real spectral data layer.
  const bar=$("spectralBar"); bar.innerHTML="";
  let seed=el.number*9973;
  const rnd=()=>{ seed=(seed*1103515245+12345)%2147483648; return seed/2147483648; };
  for(let i=0;i<14;i++){
    const line=document.createElement("i");
    const hue=Math.floor(rnd()*360);
    line.style.left=(4+rnd()*92)+"%";
    line.style.background=`hsl(${hue} 95% 65%)`;
    line.style.boxShadow=`0 0 8px hsl(${hue} 95% 65%)`;
    bar.appendChild(line);
  }
}

function openDetail(el){
  selected=el;
  document.querySelectorAll(".tile").forEach(t=>t.classList.toggle("selected",t.dataset.symbol===el.symbol));
  $("detailSymbol").textContent=el.symbol;
  $("detailSymbol").style.setProperty("--c",tileColor(el));
  $("detailName").textContent=el.name;
  $("detailMeta").textContent=`${el.number} · ${el.family} · Group ${el.group} · Period ${el.period}`;
  $("detailStory").textContent=el.story;
  const facts=[
    ["Atomic mass",el.mass],["State at "+tempC+"°C",stateAt(el,tempC)],
    ["Melts",el.melt===null?"Unknown":el.melt+"°C"],["Boils",el.boil===null?"Unknown":el.boil+"°C"],
    ["Family",el.family],["Russell octave",el.russell?el.russell:"Coming: Secret of Light layer"]
  ];
  $("detailGrid").innerHTML=facts.map(([k,v])=>`<div class="fact"><small>${k}</small><strong>${v}</strong></div>`).join("");
  $("detailLife").innerHTML=(el.uses.length?el.uses:["Research layer coming"]).map(u=>`<span class="lifeTag">${u}</span>`).join("");
  const sameFamily=ELEMENTS.filter(e=>e.family===el.family && e.symbol!==el.symbol).slice(0,8);
  $("detailLinks").innerHTML=sameFamily.map(e=>`<button type="button" class="linkTag" data-sym="${e.symbol}">${e.symbol} ${e.name}</button>`).join("");
  $("detailLinks").querySelectorAll("[data-sym]").forEach(btn=>{
    btn.addEventListener("click",()=>openDetail(ELEMENTS.find(e=>e.symbol===btn.dataset.sym)));
  });
  spectral(el);
  $("detailOverlay").classList.remove("hidden");
  document.body.style.overflow="hidden";
}
function closeDetail(){
  $("detailOverlay").classList.add("hidden");
  document.body.style.overflow="";
}

// Landing
$("tapBtn").addEventListener("click",()=>{
  $("landing").classList.add("hidden");
  $("appShell").classList.remove("hidden");
  window.scrollTo(0,0);
});

// Controls
searchInput.addEventListener("input",applyFilters);
document.querySelectorAll("#lifeChips .chip").forEach(chip=>{
  chip.addEventListener("click",()=>{
    document.querySelectorAll("#lifeChips .chip").forEach(c=>c.classList.remove("active"));
    chip.classList.add("active"); lifeFilter=chip.dataset.life; applyFilters();
  });
});
$("tempRange").addEventListener("input",e=>{
  tempC=Number(e.target.value);
  $("tempValue").textContent=tempC+"°C";
  applyFilters();
});
$("colorToggle").addEventListener("click",()=>{
  colorMode=colorMode==="family"?"real":"family";
  $("colorToggle").textContent=colorMode==="family"?"Real Colour":"Family Colour";
  applyFilters();
});

// Views + bottom nav
function setView(view){
  document.querySelectorAll(".viewBtn").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
  document.querySelectorAll("#bottomNav button").forEach(b=>b.classList.toggle("active",b.dataset.nav===view));
  $("boardWrap").classList.toggle("hidden",view!=="board");
  $("graphWrap").classList.toggle("hidden",view!=="graph");
  $("russellWrap").classList.toggle("hidden",view!=="russell");
  if(view==="graph") drawGraphPlaceholder();
}
document.querySelectorAll(".viewBtn").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
document.querySelectorAll("#bottomNav button").forEach(b=>b.addEventListener("click",()=>{
  const nav=b.dataset.nav;
  if(nav==="search"){ setView("board"); searchInput.focus(); return; }
  if(nav==="life"||nav==="temp"){ setView("board"); $("controls").scrollIntoView({behavior:"smooth"}); return; }
  setView(nav);
}));

function drawGraphPlaceholder(){
  const c=$("graphCanvas"), ctx=c.getContext("2d");
  const r=c.getBoundingClientRect(); c.width=r.width*2; c.height=r.height*2; ctx.scale(2,2);
  ctx.clearRect(0,0,r.width,r.height);
  const pts=ELEMENTS.slice(0,36).map((el,i)=>{
    const a=i/36*Math.PI*2, rad=Math.min(r.width,r.height)*0.36;
    return {el,x:r.width/2+Math.cos(a)*rad,y:r.height/2+Math.sin(a)*rad};
  });
  ctx.strokeStyle="rgba(255,255,255,.14)";
  pts.forEach((p,i)=>{ const q=pts[(i+1)%pts.length]; ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y); ctx.stroke(); });
  pts.forEach(p=>{
    ctx.fillStyle=p.el.color; ctx.beginPath(); ctx.arc(p.x,p.y,13,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#0b0d20"; ctx.font="bold 10px sans-serif"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.fillText(p.el.symbol,p.x,p.y);
  });
}

// Detail close + tone
$("detailClose").addEventListener("click",closeDetail);
$("detailOverlay").addEventListener("click",e=>{ if(e.target.id==="detailOverlay") closeDetail(); });
document.addEventListener("keydown",e=>{ if(e.key==="Escape") closeDetail(); });
$("toneBtn").addEventListener("click",()=>{
  if(!selected) return;
  const AC=window.AudioContext||window.webkitAudioContext; if(!AC) return;
  const ctx=new AC(), osc=ctx.createOscillator(), gain=ctx.createGain();
  // Placeholder tone from group. Russell tone replaces this later.
  osc.frequency.value=220*Math.pow(2,((selected.group-1)%12)/12);
  osc.type="sine"; gain.gain.setValueAtTime(0.0001,ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.18,ctx.currentTime+0.05);
  gain.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+1.2);
  osc.connect(gain).connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime+1.25);
});
$("adminLink").addEventListener("click",()=>alert("Admin layer comes later. No PIN in V1 code."));

// Dot grid background, React Bits style, plain canvas
(function dots(){
  const c=$("dotCanvas"), ctx=c.getContext("2d"); let mx=-999,my=-999;
  function resize(){ c.width=innerWidth; c.height=innerHeight; }
  resize(); addEventListener("resize",resize);
  addEventListener("pointermove",e=>{mx=e.clientX;my=e.clientY;});
  (function draw(){
    ctx.clearRect(0,0,c.width,c.height);
    for(let x=18;x<c.width;x+=34) for(let y=18;y<c.height;y+=34){
      const d=Math.hypot(x-mx,y-my), glow=Math.max(0,1-d/180);
      ctx.fillStyle=`rgba(45,212,191,${0.10+glow*0.55})`;
      ctx.beginPath(); ctx.arc(x,y,1.4+glow*2.2,0,Math.PI*2); ctx.fill();
    }
    requestAnimationFrame(draw);
  })();
})();

// PWA
if("serviceWorker" in navigator){
  addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
}

renderBoard();
setView("board");
})();
