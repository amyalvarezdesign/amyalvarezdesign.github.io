/* Motion, built with GSAP + ScrollTrigger in layers.
   Layer 0: the sky (star, blur, shadows) drifts slowest.
   Layer 1: the vellum lifts with scroll (existing --p), plus a soft intro.
   Layer 2: the name, meta and buttons move fastest, so the hero reads in depth.
   Layer 3: content sheets rise in staggered batches as they enter.
   Layer 4: chapter and title backgrounds drift slower than their text. */
(()=>{
if(!document.documentElement.classList.contains("gsap"))return;
const g=window.gsap;g.registerPlugin(ScrollTrigger);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const ease="power3.out";

/* hero */
const hero=document.querySelector("[data-hero]");
if(hero){
 const sky=hero.querySelector(".sky-one"),blur=hero.querySelector(".sky-blur"),shade=hero.querySelector(".sky-shade");
 const name=$$(".hname>span",hero),meta=hero.querySelector(".hmeta"),lnk=hero.querySelector(".lnk"),star=hero.querySelector(".hstar"),hint=hero.querySelector(".hint");
 const intro=g.timeline({defaults:{ease,duration:1.4}});
 if(sky)intro.from(sky,{autoAlpha:0,scale:.86,duration:2.2},0);
 intro.from(name,{yPercent:40,autoAlpha:0,stagger:.14},.25);
 if(meta)intro.from(meta,{autoAlpha:0,y:-14},.55);
 if(star)intro.from(star,{autoAlpha:0,scale:.6,duration:1.6},.6);
 if(lnk)intro.from(lnk,{autoAlpha:0,y:18},.8);
 if(hint)intro.from(hint,{autoAlpha:0},1.1);
 const st={trigger:hero,start:"top top",end:"bottom bottom",scrub:.6};
 [[sky,-6],[blur,-4],[shade,-8]].forEach(([el,y])=>el&&g.to(el,{yPercent:y,ease:"none",scrollTrigger:st}));
 if(name.length)g.to(name,{yPercent:i=>-10-i*6,ease:"none",scrollTrigger:st});
 if(lnk)g.to(lnk,{y:-40,ease:"none",scrollTrigger:st});
}

/* reveals: content rises in staggered layers */
const rv=$$("[data-rv]");
g.set(rv,{autoAlpha:0,y:32});
ScrollTrigger.batch(rv,{start:"top 92%",once:true,
 onEnter:b=>g.to(b,{autoAlpha:1,y:0,duration:1.1,ease,stagger:.09,overwrite:true,onComplete(){b.forEach(el=>el.classList.add("in"))}})});

/* depth on chapter and title backgrounds: text moves a little faster than its ground */
$$(".chap,.ptitle,.ahero,.brief").forEach(sec=>{
 const txt=sec.querySelector("h1,h2");
 if(txt&&!txt.closest("[data-rv]")&&!txt.querySelector("[data-rv]"))g.fromTo(txt,{y:30},{y:-30,ease:"none",scrollTrigger:{trigger:sec,start:"top bottom",end:"bottom top",scrub:.8}});
 g.fromTo(sec,{backgroundPosition:"50% 0%"},{backgroundPosition:"50% 30%",ease:"none",scrollTrigger:{trigger:sec,start:"top bottom",end:"bottom top",scrub:true}});
});

/* contact footer: blurred ground slower than the card */
const cx=document.querySelector("#contact");
if(cx){const card=cx.querySelector(".dcard,.pcard");
 if(card)g.fromTo(card,{y:60},{y:0,ease:"none",scrollTrigger:{trigger:cx,start:"top bottom",end:"center center",scrub:.8}});}

addEventListener("load",()=>ScrollTrigger.refresh());
})();

/* ---------- personality pieces (each in its own layers) ---------- */
(()=>{
const g=window.gsap;if(!g||!document.documentElement.classList.contains("gsap"))return;
const shown=el=>el&&el.offsetParent!==null;

/* A: zoetrope. Layer 1 the disc steps a frame at a time (the star leaps in place),
   layer 2 the etched sunburst turns smoothly the other way, layer 3 the rim text drifts. */
document.querySelectorAll("[data-zoe]").forEach(z=>{if(!shown(z))return;
 const disc=z.querySelectorAll(".zdisc"),rays=z.querySelector(".zrays"),txt=z.querySelector(".ztext");
 const tgt=[...disc,rays,txt].filter(Boolean);
 tgt.forEach(e=>g.set(e,e instanceof SVGElement?{svgOrigin:"0 0"}:{transformOrigin:"50% 50%",force3D:true}));
 /* v16.7: a smooth, slow turn (the stepped version read as stopping) */
 const step=g.to(disc,{rotation:-360,duration:48,ease:"none",repeat:-1});
 const sun=g.to(rays,{rotation:360,duration:150,ease:"none",repeat:-1});
 const ring=g.to(txt,{rotation:-360,duration:90,ease:"none",repeat:-1});
 const tl=[step,sun,ring];
 z.addEventListener("mouseenter",()=>tl.forEach(t=>g.to(t,{timeScale:2,duration:.8})));
 z.addEventListener("mouseleave",()=>tl.forEach(t=>g.to(t,{timeScale:1,duration:.9})));
 ScrollTrigger.create({trigger:z,start:"top bottom",end:"bottom top",onToggle:s=>tl.forEach(t=>s.isActive?t.play():t.pause())});
 if(!z.closest(".hero"))g.from(z,{scale:.86,rotation:-25,autoAlpha:0,duration:1.6,ease:"power3.out",scrollTrigger:{trigger:z,start:"top 85%",once:true}});
});

/* B: fairy ring. Pinned; ground, back ring, glow and front ring scale at different rates,
   so the camera seems to fall through the middle of the ring into the next section. */
document.querySelectorAll("[data-ring]").forEach(sec=>{if(!shown(sec))return;
 const q=s=>sec.querySelector(s);
 g.to(sec.querySelectorAll(".mu .mcap"),{opacity:.82,duration:2.4,ease:"sine.inOut",yoyo:true,repeat:-1,stagger:{each:.08,from:"random"}});
 if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 /* gentle depth while scrolling past: no pinning, the page keeps moving normally */
 const st={trigger:sec,start:"top bottom",end:"bottom top",scrub:.8};
 g.fromTo(q(".ring-back"),{yPercent:-6},{yPercent:6,ease:"none",scrollTrigger:st});
 g.fromTo(q(".ring-front"),{yPercent:10},{yPercent:-10,ease:"none",scrollTrigger:st});
 g.fromTo(q(".ring-txt"),{y:40},{y:-40,ease:"none",scrollTrigger:st});
 if(sec.hasAttribute("data-ringhead"))return;
 /* the ring is a portal: clicking it (or the button) dives through the middle into the concepts */
 const go=e=>{if(e.target.closest("a")&&!e.target.closest(".ring-txt"))return;e.preventDefault();e.stopPropagation();
  const href=(q(".ring-txt a")||{}).getAttribute?q(".ring-txt a").getAttribute("href"):"concepts.html";
  try{sessionStorage.setItem("pt","1")}catch(_){}
  g.timeline({onComplete:()=>location.href=href})
   .to(q(".ring-txt"),{autoAlpha:0,y:-30,duration:.35,ease:"power1.in"},0)
   .to(q(".ring-ground"),{scale:2.4,duration:1.1,ease:"power2.in"},0)
   .to(q(".ring-back"),{scale:2.8,duration:1.1,ease:"power2.in"},0)
   .to(q(".ring-glow"),{scale:8,opacity:1,duration:1.1,ease:"power2.in"},0)
   .to(q(".ring-front"),{scale:5,yPercent:30,duration:1,ease:"power2.in"},0)
   .to(q(".ring-fade"),{opacity:1,background:"#D8D5DE",duration:.35},.85)};
 q(".ring-pin").addEventListener("click",go,true);
 q(".ring-pin").style.cursor="pointer";
});

/* C: shooting stars. Far stars are small, dim and slow; near stars are big and fast. */
const skies=[...document.querySelectorAll(".shoot-sky")].filter(shown);
skies.forEach(sky=>{
 const stars=[...sky.querySelectorAll(".ss")];
 let first=true;const fly=(el,i,d0)=>{const W=sky.clientWidth,H=sky.clientHeight,near=i===3||i===0;
  const x0=W*(.35+Math.random()*.7),y0=H*(Math.random()*.45),d=(near?.55:.3)*W,ang=Math.PI*(.84+Math.random()*.06);
  g.timeline({delay:(d0!=null?d0:1+Math.random()*(near?7:5)),onComplete:()=>fly(el,i)})
   .set(el,{x:x0,y:y0,rotation:ang*180/Math.PI,transformOrigin:"0 50%",autoAlpha:0,scaleX:.3})
   .to(el,{autoAlpha:near?1:.55,scaleX:1,duration:.25,ease:"power1.out"})
   .to(el,{x:x0+Math.cos(ang)*d,y:y0+Math.sin(ang)*d,duration:near?1.1:1.9,ease:"power2.in"},0)
   .to(el,{autoAlpha:0,scaleX:.4,duration:.4},"-=.4")};
 stars.forEach((el,i)=>fly(el,i,.4+i*.9));
});
if(document.documentElement.classList.contains("px-c")||document.querySelector(".px-show-c")){
 const NS="http://www.w3.org/2000/svg";
 const mk=c=>{const s=document.createElementNS(NS,"svg");s.setAttribute("class",c);s.setAttribute("aria-hidden","true");s.innerHTML='<use href="#ss"/>';return s};
 const scope=document.querySelector(".px-show-c")||document;
 scope.querySelectorAll(".row.type>span:first-child").forEach(sp=>{const m=mk("ss-mark");m.setAttribute("viewBox","-20 -20 260 40");sp.append(m);
  g.from(m,{scaleX:0,autoAlpha:0,duration:1.2,ease:"power3.out",scrollTrigger:{trigger:sp,start:"top 90%",once:true}})});
 addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse")return;const s=mk("ss-click");s.setAttribute("viewBox","-20 -20 260 40");document.body.append(s);
  g.set(s,{left:e.clientX-10,top:e.clientY-9,rotation:155,transformOrigin:"10px 9px",scaleX:.2});
  g.timeline({onComplete:()=>s.remove()}).to(s,{scaleX:1,duration:.25,ease:"power2.out"}).to(s,{x:-70,y:30,autoAlpha:0,duration:.6,ease:"power1.in"},.1)});
}
})();

/* ---------- v11: particles, section transitions, page curtain ---------- */
(()=>{
const g=window.gsap,H=document.documentElement;
if(!g||!H.classList.contains("gsap"))return;
const small=matchMedia("(max-width:760px)").matches;

/* 1. Stardust: one fixed canvas, three depth layers. Blend mode 'difference' keeps the
      specks light on dark sections and dark on paper. Scroll speed pushes them along. */
const cv=document.createElement("canvas");cv.className="dust";cv.setAttribute("aria-hidden","true");document.body.append(cv);
const cx=cv.getContext("2d");let W,Ht,dpr=Math.min(devicePixelRatio||1,2);
const size=()=>{W=innerWidth;Ht=innerHeight;cv.width=W*dpr;cv.height=Ht*dpr;cx.setTransform(dpr,0,0,dpr,0,0)};size();addEventListener("resize",size);
const LAYERS=[{n:small?12:28,r:[.5,1],v:.08,a:.22},{n:small?7:14,r:[.9,1.5],v:.16,a:.3},{n:small?2:5,r:[1.8,2.8],v:.3,a:.18,blur:true}];
const P=[];LAYERS.forEach((L,li)=>{for(let i=0;i<L.n;i++)P.push({x:Math.random()*W,y:Math.random()*Ht,r:L.r[0]+Math.random()*(L.r[1]-L.r[0]),v:L.v*(.6+Math.random()*.8),a:L.a*(.5+Math.random()*.5),ph:Math.random()*6.28,li,L})});
let vel=0,lastY=scrollY,mx=-999,my=-999;
addEventListener("scroll",()=>{vel+=(scrollY-lastY)*.04;lastY=scrollY},{passive:true});
addEventListener("pointermove",e=>{mx=e.clientX;my=e.clientY},{passive:true});
g.ticker.add((t)=>{cx.clearRect(0,0,W,Ht);vel*=.9;
 for(const p of P){p.y-=p.v+vel*(p.li+1)*.6;p.x+=Math.sin(t*.4+p.ph)*.15*(p.li+1);
  const dx=p.x-mx,dy=p.y-my,d=dx*dx+dy*dy;if(d<9000){p.x+=dx*.02;p.y+=dy*.02}
  if(p.y<-10){p.y=Ht+10;p.x=Math.random()*W}if(p.y>Ht+10){p.y=-10;p.x=Math.random()*W}
  const tw=.65+.35*Math.sin(t*1.6+p.ph*3);
  cx.globalAlpha=p.a*tw;cx.fillStyle="#fff";cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.fill();
  if(p.L.blur){cx.globalAlpha=p.a*tw*.25;cx.beginPath();cx.arc(p.x,p.y,p.r*3.2,0,6.283);cx.fill()}}});

/* 2. Spores inside the fairy ring: pale motes rising from the mushrooms, slower near the back. */
document.querySelectorAll("[data-ring] .ring-pin").forEach(pin=>{if(pin.offsetParent===null)return;
 const c=document.createElement("canvas");c.className="spores";pin.insertBefore(c,pin.querySelector(".ring-front"));
 const k=c.getContext("2d");let w,h;const fit=()=>{w=pin.clientWidth;h=pin.clientHeight;c.width=w*dpr;c.height=h*dpr;k.setTransform(dpr,0,0,dpr,0,0)};fit();addEventListener("resize",fit);
 const S=[...Array(small?22:45)].map(()=>{const a=Math.random()*6.283;return{a,x:0,y:0,life:Math.random(),sp:.002+Math.random()*.004,r:.6+Math.random()*1.8,drift:(Math.random()-.5)*.5}});
 let on=false;ScrollTrigger.create({trigger:pin,start:"top bottom",end:"bottom top",onToggle:s=>on=s.isActive});
 g.ticker.add(t=>{if(!on)return;k.clearRect(0,0,w,h);
  const ar=w/h>1?1:1.7,rx=w*.36*ar,ry=h*.14*(w/h>1?1:.9),cy=h*(w/h>1?.55:.64);
  for(const s of S){s.life+=s.sp;if(s.life>1){s.life=0;s.a=Math.random()*6.283}
   const bx=w/2+Math.cos(s.a)*rx,by=cy+Math.sin(s.a)*ry,front=Math.sin(s.a)>0;
   const x=bx+Math.sin(t+s.a*5)*8+s.drift*s.life*60,y=by-s.life*(front?140:90);
   k.globalAlpha=Math.sin(s.life*Math.PI)*(front?.9:.5);k.fillStyle="#dfe6f7";
   k.beginPath();k.arc(x,y,s.r*(front?1.2:.8),0,6.283);k.fill();
   k.globalAlpha*=.2;k.beginPath();k.arc(x,y,s.r*4,0,6.283);k.fill()}});
});

if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;

/* 3. Section transitions: each section opens like a sheet pulled from a sleeve
      (clip + lift), and its contents follow a beat later. */
const secs=[...document.querySelectorAll("body>section,body>header.ptitle,body>header.ahero,body>.band")]
 .filter(s=>!s.matches(".scene,.ring-sec,.hero,.px-sec:not(.px-a-sec)")&&s.offsetParent!==null);
secs.forEach((s,i)=>{if(i===0&&s.getBoundingClientRect().top<innerHeight)return;
 const inner=s.querySelector(":scope>.wrap,:scope>.dcard-wrap");
 if(inner)g.fromTo(inner,{y:70},{y:0,ease:"none",scrollTrigger:{trigger:s,start:"top bottom",end:"top 30%",scrub:.8}});
});

/* 4. Big headings: letters rise out of a blur, one after another. */
const split=el=>{const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();
   c.textContent.split(/(\s+)/).forEach(wd=>{if(!wd)return;if(/^\s+$/.test(wd)){f.append(wd);return}
    const w=document.createElement("span");w.className="sw";[...wd].forEach(ch=>{const s=document.createElement("span");s.className="sc";s.textContent=ch;w.append(s)});f.append(w)});
   c.replaceWith(f)}else if(c.nodeType===1&&!c.matches("svg,.ic"))walk(c)})};walk(el);return el.querySelectorAll(".sc")};
document.querySelectorAll("h1 .rough,h2.disp .rough,h2.disp.rough,.dcard h2,.ab-title").forEach(h=>{
 if(h.closest(".hero,[data-rv]")||h.offsetParent===null)return;
 /* the rough ink filter can't be split into letters, so the whole word is wiped in like ink soaking into paper */
 const first=h.closest(".ptitle")&&h.getBoundingClientRect().top<innerHeight;
 g.fromTo(h,{y:28,opacity:0},{y:0,opacity:1,duration:1.1,ease:"power3.out",delay:first?.55:0,
  scrollTrigger:first?undefined:{trigger:h,start:"top 88%",once:true}});
});

/* 5. Page curtain: a vellum sheet with the star falls over the page when you leave
      and lifts when the next page arrives. */
/* v16: a soft dusk fade instead of a full sheet: the page dims into the night and the next one surfaces out of it */
const cur=document.createElement("div");cur.className="curtain soft";cur.setAttribute("aria-hidden","true");document.body.append(cur);
if(H.classList.contains("pt-in")){g.set(cur,{opacity:1});H.classList.remove("pt-in");g.to(cur,{opacity:0,duration:.7,ease:"power2.out",delay:.05})}else g.set(cur,{opacity:0});
document.addEventListener("click",e=>{const a=e.target.closest("a[href]");if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target)return;
 const href=a.getAttribute("href");if(!href||href.startsWith("#")||/^(https?:|mailto:|tel:)/.test(href)||!/\.html/.test(href))return;
 if(href.split("#")[0]===location.pathname.split("/").pop())return;
 e.preventDefault();try{sessionStorage.setItem("pt","1")}catch(_){}
 g.to(cur,{opacity:1,duration:.38,ease:"power1.in",onComplete:()=>location.href=a.href})});
addEventListener("pageshow",e=>{if(e.persisted)g.set(cur,{opacity:0})});
})();

/* ---------- v12: concept stack + mushroom hover ---------- */
(()=>{const g=window.gsap;if(!g||!document.documentElement.classList.contains("gsap"))return;
/* concepts arrive as layered vellum sheets: each new sheet slides over the last,
   which sinks back and dims */
const cs=[...document.querySelectorAll(".cst")];
cs.forEach((c,i)=>{const sh=c.querySelector(".cst-sheet");
 g.from(sh,{y:120,duration:1.1,ease:"power3.out",scrollTrigger:{trigger:c,start:"top 95%",once:true}});
 const nx=cs[i+1];if(!nx)return;
 g.to(sh,{scale:.95,ease:"none",scrollTrigger:{trigger:nx,start:"top 60%",end:"top 20%",scrub:true}});
});
/* mushrooms light up and hop when the cursor comes near */
document.querySelectorAll("[data-ring] .ring-pin").forEach(pin=>{
 const ms=[...pin.querySelectorAll(".mu")];let boxes=[];
 const measure=()=>{boxes=ms.map(m=>{const r=m.getBoundingClientRect();return{m,x:r.left+r.width/2,y:r.top+r.height/2,s:Math.max(r.width,r.height)}})};
 let last=0;
 pin.addEventListener("pointermove",e=>{const now=performance.now();if(now-last>200){measure();last=now}
  for(const b of boxes){const d=Math.hypot(e.clientX-b.x,e.clientY-b.y),near=d<Math.max(46,b.s*.9);
   if(near&&!b.m.classList.contains("lit")){b.m.classList.add("lit");const mb=b.m.querySelector(".mb");
    g.timeline().to(mb,{scaleY:.86,scaleX:1.1,duration:.08,ease:"power1.out"}).to(mb,{y:-14,scaleY:1.08,scaleX:.95,duration:.2,ease:"power2.out"})
     .to(mb,{y:0,scaleY:1,scaleX:1,duration:.7,ease:"bounce.out"})}
   else if(!near&&b.m.classList.contains("lit")&&d>b.s*1.6)b.m.classList.remove("lit")}});
 pin.addEventListener("pointerleave",()=>ms.forEach(m=>m.classList.remove("lit")));
});
})();

/* ---------- v13: hero wheel options ---------- */
(()=>{const g=window.gsap,H=document.documentElement;if(!g||!H.classList.contains("gsap")||!H.classList.contains("hero-z"))return;
const hero=document.querySelector("[data-hero]");if(!hero)return;
const z=hero.querySelector(".sky-zoe .zoe"),name=hero.querySelector(".hname"),meta=hero.querySelector(".hmeta"),lnk=hero.querySelector(".lnk");
const st={trigger:hero,start:"top top",end:"bottom bottom",scrub:.7};
const disc=z.querySelector(".zdisc"),rays=z.querySelector(".zrays"),ring=z.querySelector(".ztext");
/* in every option the rays and rim text also turn with the scroll, layered over the stepped disc */
g.to(z.querySelector(".zsvg"),{rotation:-30,transformOrigin:"50% 50%",ease:"none",scrollTrigger:st});
if(H.classList.contains("hero-z1")){
 g.fromTo(z,{yPercent:0},{yPercent:-62,scale:.82,ease:"none",scrollTrigger:st});
 g.to(name,{yPercent:-60,autoAlpha:0,ease:"none",scrollTrigger:{trigger:hero,start:"top top",end:"35% top",scrub:.6}});
}else if(H.classList.contains("hero-z2")){
 g.fromTo(z,{scale:3.1,y:()=>innerHeight*.38,transformOrigin:"50% 10.7%"},{scale:1,y:0,ease:"none",scrollTrigger:st});
 g.fromTo(name,{autoAlpha:0,y:40},{autoAlpha:1,y:0,ease:"none",scrollTrigger:{trigger:hero,start:"40% top",end:"80% bottom",scrub:.6}});
}else{
 g.fromTo(z,{xPercent:0,rotation:0},{xPercent:-58,rotation:-200,ease:"none",scrollTrigger:st});
 g.to(name,{xPercent:-30,autoAlpha:0,ease:"none",scrollTrigger:{trigger:hero,start:"top top",end:"40% top",scrub:.6}});
}
if(lnk)g.to(lnk,{autoAlpha:0,ease:"none",scrollTrigger:{trigger:hero,start:"top top",end:"25% top",scrub:true}});
})();
