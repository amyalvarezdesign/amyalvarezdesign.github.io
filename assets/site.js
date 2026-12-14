
setTimeout(()=>document.documentElement.classList.remove("pt-in"),1800);
const ES=document.documentElement.lang==="es",BASE=document.documentElement.dataset.base||"";
{
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const cl=x=>Math.max(0,Math.min(1,x));
const $$=(s,r=document)=>[...r.querySelectorAll(s)];

/* scroll-linked progress: hero vellum and home scenes */
const hero=document.querySelector("[data-hero]");
const scenes=$$("[data-scene]");
let busy=false;
const run=()=>{busy=false;const vh=innerHeight;
 if(hero){const r=hero.getBoundingClientRect();const p=cl(-r.top/(hero.offsetHeight-vh||1));hero.style.setProperty("--p",cl((p-.06)/.7).toFixed(3))}
 for(const s of scenes){const r=s.getBoundingClientRect();const p=cl(-r.top/(s.offsetHeight-vh||1));
  s.style.setProperty("--c",cl(p/.55).toFixed(3));s.style.setProperty("--r",cl(p/.6).toFixed(3));s.style.setProperty("--k",cl((p-.5)/.25).toFixed(3))}};
if(!still&&(hero||scenes.length)){addEventListener("scroll",()=>{if(!busy){busy=true;requestAnimationFrame(run)}},{passive:true});addEventListener("resize",run);run()}
else scenes.forEach(s=>{s.style.setProperty("--k",1);s.style.setProperty("--r",1)});

/* reveal on scroll */
const rv=$$("[data-rv]");
const GS=!still&&window.gsap&&window.ScrollTrigger;if(GS)document.documentElement.classList.add("gsap");
if(GS){}else if(!still){
 let pend=false;
 const check=()=>{pend=false;const h=innerHeight*.92;let k=0;for(const el of rv){if(!el.classList.contains("in")&&el.getBoundingClientRect().top<h){el.style.setProperty("--rd",(Math.min(k++,5)*.09)+"s");el.classList.add("in")}}};
 addEventListener("scroll",()=>{if(!pend){pend=true;requestAnimationFrame(check)}},{passive:true});
 addEventListener("resize",check);addEventListener("load",check);check();
}else rv.forEach(el=>el.classList.add("in"));

/* lightbox */
const lb=document.getElementById("lb");
let openLB=()=>{};
if(lb){
 let list=[],i=0;const im=lb.querySelector("img"),cap=lb.querySelector("[data-cap]"),cnt=lb.querySelector("[data-count]");
 const show=()=>{const f=list[i];im.src=f.src;im.alt=f.alt;cap.textContent=f.alt||"";cnt.textContent=(i+1)+" / "+list.length};
 openLB=(l,k)=>{list=l;i=k;show();lb.showModal?lb.showModal():lb.setAttribute("open","")};
 const SKIP="a,button,nav,footer,[data-book],.uikit,.bm,.uses,.m-side,.nameplay,.brandbox .fan,dialog,.ccard,.cf,.shot,.hero";
 const ok=im=>im.closest("main,body")&&!im.closest(SKIP)&&!im.closest("#lb");
 $$("img").forEach(im=>{if(ok(im))im.classList.add("zoom")});
 document.addEventListener("click",e=>{const f=e.target.closest("img.zoom");if(!f)return;if(f.closest("[data-scroll]")&&f.closest("[data-scroll]").dataset.dragged==="1")return;
  const g=f.closest("[data-lbg]")||f.closest(".sec,.ahero,.brief,section")||document.body;const l=$$("img.zoom",g);openLB(l,Math.max(0,l.indexOf(f)))});
 lb.querySelector("[data-prev]").addEventListener("click",()=>{i=(i-1+list.length)%list.length;show()});
 lb.querySelector("[data-next]").addEventListener("click",()=>{i=(i+1)%list.length;show()});
 lb.querySelector("[data-close]").addEventListener("click",()=>lb.close());
 lb.addEventListener("keydown",e=>{if(e.key==="ArrowRight")lb.querySelector("[data-next]").click();if(e.key==="ArrowLeft")lb.querySelector("[data-prev]").click()});
}

/* flipbook catalogs */
$$("[data-book]").forEach(b=>{
 const bk=b.querySelector(".bk"),leaves=$$(".leaf",b),n=leaves.length,pg=b.querySelector("[data-bpg]");
 const pages=$$(".leaf img",b).length;let cur=0;
 const render=moving=>{
  leaves.forEach((l,k)=>{l.classList.toggle("flip",k<cur);l.style.zIndex=k===moving?n+2:(k<cur?k+1:n-k)});
  leaves.forEach((l,k)=>l.classList.toggle("turning",k===moving));
  bk.classList.toggle("opened",cur>0);
  pg.textContent=cur===0?(ES?"Portada":"Cover"):cur===n?(ES?"Contraportada":"Back"):(ES?`Páginas ${2*cur}–${Math.min(2*cur+1,pages)} de ${pages}`:`Pages ${2*cur}–${Math.min(2*cur+1,pages)} of ${pages}`);
  if(moving!=null){clearTimeout(b._t);b._t=setTimeout(()=>render(),1100)}
 };
 const go=t=>{t=Math.max(0,Math.min(n,t));if(t===cur)return;const moving=t>cur?cur:t;cur=t;render(still?null:moving)};
 leaves.forEach((l,k)=>l.addEventListener("click",()=>go(k<cur?cur-1:cur+1)));
 b.querySelector("[data-bnext]").addEventListener("click",()=>go(cur+1));
 b.querySelector("[data-bprev]").addEventListener("click",()=>go(cur-1));
 b.querySelector("[data-bfull]").addEventListener("click",()=>{const l=$$(".leaf img",b);openLB(l,Math.max(0,Math.min(l.length-1,2*cur-1)))});
 render();
});

/* flavour switcher */
$$("[data-swap]").forEach(s=>{const tabs=$$("[role=tab]",s),figs=$$("figure",s);
 tabs.forEach((t,k)=>t.addEventListener("click",()=>{tabs.forEach((x,j)=>x.setAttribute("aria-selected",j===k));figs.forEach((f,j)=>f.classList.toggle("on",j===k));s.style.setProperty("--acc",t.dataset.acc)}))});

/* presentation screen: slow crossfade */
$$("[data-auto]").forEach(s=>{const f=$$("figure",s);let k=0;if(!still&&f.length>1)setInterval(()=>{f[k].classList.remove("on");k=(k+1)%f.length;f[k].classList.add("on")},4200)});

/* windows that scroll their page by themselves; the visitor can take over */
$$("[data-scroll]").forEach(el=>{
 let dir=1,pause=0,vis=false,last=0,pos=0;
 const hold=()=>{pause=performance.now()+5000};
 ["wheel","touchstart","pointerdown","keydown"].forEach(ev=>el.addEventListener(ev,hold,{passive:true}));
 if(still)return;
 if("IntersectionObserver" in window)new IntersectionObserver(es=>es.forEach(e=>vis=e.isIntersecting)).observe(el);else vis=true;
 const tick=t=>{const dt=Math.min(64,t-(last||t));last=t;
  if(vis&&t>pause){const max=el.scrollHeight-el.clientHeight;if(max>4){if(Math.abs(el.scrollTop-pos)>3)pos=el.scrollTop;pos=Math.max(0,Math.min(max,pos+dir*dt*.045));el.scrollTop=pos;if(pos>=max-1){dir=-1;pause=t+1800}else if(pos<=0&&dir<0){dir=1;pause=t+1800}}}
  requestAnimationFrame(tick)};
 requestAnimationFrame(tick);
});

/* home panels */
const pf=document.querySelector("[data-panels]");
if(pf){
 const cols=$$(".pcol",pf),ims=$$(".pimg",pf),infos=$$(".pinfo",pf);
 const hov=k=>{if(pf.classList.contains("open"))return;ims.forEach((m,j)=>m.classList.toggle("hov",j===k));cols.forEach((c,j)=>c.classList.toggle("lit",j===k))};
 const open=k=>{pf.classList.add("open");ims.forEach((m,j)=>{m.classList.toggle("full",j===k);m.classList.toggle("hov",j===k)});infos.forEach((m,j)=>m.classList.toggle("on",j===k));pf.querySelector(".pclose").focus({preventScroll:true})};
 const close=()=>{pf.classList.remove("open");ims.forEach(m=>m.classList.remove("full","hov"));infos.forEach(m=>m.classList.remove("on"))};
 cols.forEach((c,k)=>{c.addEventListener("pointerenter",()=>hov(k));c.addEventListener("focus",()=>hov(k));c.addEventListener("click",()=>open(k))});
 pf.addEventListener("pointerleave",()=>hov(-1));
 pf.querySelector(".pclose").addEventListener("click",close);
 addEventListener("keydown",e=>{if(e.key==="Escape"&&pf.classList.contains("open"))close()});
}

/* work filter */
const chips=$$(".chip");
chips.forEach(c=>c.addEventListener("click",()=>{const f=c.dataset.f;chips.forEach(x=>{x.classList.toggle("on",x===c);x.setAttribute("aria-pressed",x===c)});
 $$(".wcard").forEach(w=>w.classList.toggle("hide",f!=="all"&&!w.dataset.k.split(" ").includes(f)))}));

/* concept folders: full board as one continuous image */
const dlg=document.getElementById("dlg");
if(dlg&&window.CONCEPTS){
 const openC=k=>{const c=window.CONCEPTS[k];if(!c)return;
  dlg.querySelector("[data-t]").textContent=c.t;dlg.querySelector("[data-m]").textContent=c.m;dlg.querySelector("[data-d]").textContent=c.d;
  dlg.querySelector(".gal").innerHTML=[1,2,3,4].map(n=>`<img src="${BASE}img/${k}-${n}.webp" alt="${c.t}, ${ES?"parte "+n+" de la lámina":"board part "+n}" loading="lazy">`).join("");
  dlg.showModal?dlg.showModal():dlg.setAttribute("open","");dlg.scrollTop=0};
 document.addEventListener("click",e=>{const b=e.target.closest("[data-concept]");if(b)openC(b.dataset.concept)});
 dlg.querySelector("[data-close]").addEventListener("click",()=>dlg.close());
 dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
 if(location.hash)openC(location.hash.slice(1));
}

/* copy email */
const cb=document.getElementById("copyMail");
if(cb)cb.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(document.getElementById("mail").textContent);cb.textContent=ES?"Copiado":"Copied"}catch(err){cb.textContent=ES?"Selecciónalo para copiar":"Select it to copy"}setTimeout(()=>cb.textContent=ES?"Copiar correo":"Copy email",2200)});
}
{
/* concepts carousel */
const tr=document.querySelector("[data-ctrack]");
if(tr){const step=()=>(tr.querySelector(".ccard")?.offsetWidth||260)+18;
 document.querySelector("[data-cnext]").addEventListener("click",()=>tr.scrollBy({left:step(),behavior:"smooth"}));
 document.querySelector("[data-cprev]").addEventListener("click",()=>tr.scrollBy({left:-step(),behavior:"smooth"}));}
/* Artesa live UI kit */
document.querySelectorAll("[data-toggle]").forEach(b=>b.addEventListener("click",()=>{const on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",on);b.textContent=(on?"♥ ":"♡ ")+b.textContent.slice(2)}));
const q=document.querySelector(".ui-qty output");
document.querySelectorAll("[data-q]").forEach(b=>b.addEventListener("click",()=>{q.textContent=Math.max(1,+q.textContent+ +b.dataset.q)}));
const cart=document.querySelector(".ui-cart");
const add=document.querySelector("[data-cart]");
if(add&&cart)add.addEventListener("click",()=>{const c=cart.querySelector("[data-count]");c.textContent=+c.textContent+ +(q?q.textContent:1);cart.classList.remove("bump");void cart.offsetWidth;cart.classList.add("bump")});
document.querySelectorAll(".ui-pages").forEach(n=>n.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||!/^\d$/.test(b.textContent))return;n.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b))}));
}
document.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click",async()=>{const m=b.parentElement.querySelector("[data-mail]").textContent;try{await navigator.clipboard.writeText(m);b.textContent=ES?"Copiado":"Copied"}catch(e){b.textContent=ES?"Selecciona para copiar":"Select to copy"}setTimeout(()=>b.textContent=ES?"Copiar":"Copy",2200)}));
/* v14: white glowing cursor with a short light trail */
(()=>{if(!matchMedia("(hover:hover) and (pointer:fine)").matches||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
const c=document.createElement("canvas");c.className="gcur";c.setAttribute("aria-hidden","true");document.body.appendChild(c);
document.documentElement.classList.add("glowcur");
/* modal dialogs live in the top layer, above everything: carry the glow into whichever one is open */
const home=()=>{const d=[...document.querySelectorAll("dialog[open]")].pop();(d||document.body).appendChild(c)};
new MutationObserver(home).observe(document.body,{subtree:true,attributes:true,attributeFilter:["open"]});
const x=c.getContext("2d");let W,H,dpr=Math.min(2,devicePixelRatio||1);
const fit=()=>{W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)};fit();addEventListener("resize",fit);
let mx=-99,my=-99,px=-99,py=-99,on=false,hov=0,hs=0,down=0;const tr=[];
addEventListener("pointermove",e=>{mx=e.clientX;my=e.clientY;on=e.target.tagName!=="IFRAME";
 hov=e.target.closest&&e.target.closest("a,button,[role=button],label,summary,.zoom,img.zoom,[data-concept],.ring-pin,[data-book] .leaf")?1:0},{passive:true});
document.addEventListener("pointerleave",()=>on=false);addEventListener("blur",()=>on=false);document.addEventListener("mouseout",e=>{if(!e.relatedTarget)on=false});
addEventListener("pointerdown",()=>down=1);addEventListener("pointerup",()=>down=0);
const tick=()=>{x.clearRect(0,0,W,H);
 if(on){px+=(mx-px)*.35;py+=(my-py)*.35;if(px<-90){px=mx;py=my}
  tr.unshift({x:px,y:py});}
 if(tr.length>18)tr.length=18;
 hs+=((hov?1:0)-hs)*.18;
 x.globalCompositeOperation="lighter";x.lineCap="round";
 for(let i=1;i<tr.length;i++){const a=tr[i-1],b=tr[i],k=1-i/tr.length;
  x.strokeStyle=`rgba(225,232,255,${.38*k*k})`;x.lineWidth=7*k+.5;x.shadowColor="rgba(200,215,255,.9)";x.shadowBlur=12*k;
  x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke();}
 if(!on&&tr.length)tr.pop();
 if(on){const r=7+hs*9-down*2;x.shadowBlur=0;x.globalCompositeOperation="source-over";
  const g=x.createRadialGradient(px,py,0,px,py,r*3.4);g.addColorStop(0,"rgba(255,255,255,.55)");g.addColorStop(.35,"rgba(214,224,255,.22)");g.addColorStop(1,"rgba(214,224,255,0)");
  x.fillStyle=g;x.beginPath();x.arc(px,py,r*3.4,0,7);x.fill();
  x.beginPath();x.arc(px,py,r,0,7);x.fillStyle=hs>.5?"rgba(255,255,255,.18)":"#fff";x.fill();
  x.lineWidth=1.2;x.strokeStyle="rgba(20,24,40,.35)";x.stroke();
  if(hs>.05){x.lineWidth=1.4;x.strokeStyle=`rgba(255,255,255,${hs})`;x.beginPath();x.arc(px,py,r,0,7);x.stroke()}}
 requestAnimationFrame(tick)};requestAnimationFrame(tick)})();
/* v14 packaging viewer: product tabs, mockup / dieline switch, pouch flip */
document.querySelectorAll("[data-pk]").forEach(pk=>{
 pk.querySelectorAll(".pk-tabs [data-i]").forEach(t=>t.addEventListener("click",()=>{
  pk.querySelectorAll(".pk-tabs [data-i]").forEach(x=>x.setAttribute("aria-selected",x===t));
  pk.querySelectorAll(".pk-item").forEach(x=>x.classList.toggle("on",x.dataset.i===t.dataset.i));
  const it=pk.querySelector(".pk-item.on");const nd=!!(it&&it.hasAttribute("data-nodl"));pk.classList.toggle("nodl",nd);if(nd){pk.dataset.mode="mock";pk.querySelectorAll(".pk-mode [data-mode]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.mode==="mock"))}}));
 pk.querySelectorAll(".pk-mode [data-mode]").forEach(m=>m.addEventListener("click",()=>{
  pk.dataset.mode=m.dataset.mode;pk.querySelectorAll(".pk-mode [data-mode]").forEach(x=>x.setAttribute("aria-pressed",x===m))}));
});
document.querySelectorAll("[data-flip]").forEach(b=>b.addEventListener("click",()=>b.classList.toggle("flip")));

document.querySelectorAll("details.case").forEach(d=>d.addEventListener("toggle",()=>{try{window.ScrollTrigger&&ScrollTrigger.refresh()}catch(e){}}));
/* v16.5 warm hidden tabs, dielines and catalog pages before they are reached, so switching is instant */
(()=>{const box=document.querySelectorAll("[data-pk],[data-book],.screen,.shelf");if(!box.length||!("IntersectionObserver"in window))return;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.querySelectorAll('img[loading="lazy"]').forEach(i=>{i.loading="eager"})}),{rootMargin:"900px 0px"});
box.forEach(b=>io.observe(b))})();
/* v16.7 Kotowa format carousel: ?kw=b fanned deck, ?kw=c one frame */
(()=>{const q=new URLSearchParams(location.search).get("kw"),H=document.documentElement;if(q==="b"||q==="c")H.classList.add("kw-"+q);
document.querySelectorAll("[data-ktcar]").forEach(c=>{const w=c.querySelector(".ktwall"),f=[...w.children],n=f.length,cnt=c.querySelector(".ktcount");let i=0;
 const mode=H.classList.contains("kw-c")?"c":H.classList.contains("kw-b")?"b":"a";
 const show=k=>{i=(k+n)%n;if(cnt)cnt.textContent=(i+1)+" / "+n;if(mode==="c"){f.forEach((x,j)=>x.classList.toggle("on",j===i))}else w.scrollTo({left:f[i].offsetLeft-w.offsetLeft,behavior:"smooth"})};
 c.querySelector(".ktprev").onclick=()=>show(i-1);c.querySelector(".ktnext").onclick=()=>show(i+1);
 if(mode==="a"){let x0=0,s0=0,dn=false,mv=0;
  w.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse")return;dn=true;mv=0;x0=e.clientX;s0=w.scrollLeft;w.classList.add("drag")});
  addEventListener("pointermove",e=>{if(!dn)return;mv=Math.abs(e.clientX-x0);w.scrollLeft=s0-(e.clientX-x0)});
  addEventListener("pointerup",()=>{if(!dn)return;dn=false;w.classList.remove("drag")});
  w.addEventListener("click",e=>{if(mv>6){e.stopPropagation();e.preventDefault();mv=0}},true);
  w.addEventListener("scroll",()=>{let b=0,d=1e9;f.forEach((x,j)=>{const v=Math.abs(x.offsetLeft-w.offsetLeft-w.scrollLeft);if(v<d){d=v;b=j}});i=b;if(cnt)cnt.textContent=(i+1)+" / "+n},{passive:true});}
 if(mode==="b"){const fit=()=>{const tot=f.reduce((a,x)=>a+x.querySelector("img").offsetWidth,0),gp=parseFloat(getComputedStyle(w).columnGap)||0,ov=Math.max(0,(tot+gp*(n-1)-w.clientWidth)/(n-1));w.style.setProperty("--ov",ov+"px")};addEventListener("resize",fit);f.forEach(x=>x.querySelector("img").addEventListener("load",fit));fit()}
 if(mode==="c"){w.style.setProperty("--mh",Math.max(...f.map(x=>+x.style.getPropertyValue("--h")))+"");show(0);let t=setInterval(()=>show(i+1),1500);c.addEventListener("pointerenter",()=>clearInterval(t));c.addEventListener("pointerleave",()=>{clearInterval(t);t=setInterval(()=>show(i+1),1500)})}
});})();
/* v16.8 hero moons: each moon waxes and wanes smoothly, and the phases travel round the wheel like a zoetrope */
(()=>{const cv=document.querySelector(".zmoons");if(!cv)return;const x=cv.getContext("2d"),S=cv.width,k=S/600,C=S/2,R=30*k,T=6000;
const halo=document.createElement("canvas");halo.width=halo.height=Math.ceil(R*3.4);{const h=halo.getContext("2d"),m=halo.width/2,g=h.createRadialGradient(m,m,R*.9,m,m,m);g.addColorStop(0,"rgba(207,216,239,.85)");g.addColorStop(1,"rgba(207,216,239,0)");h.fillStyle=g;h.fillRect(0,0,halo.width,halo.width)}
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;let vis=true,last=0;
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)requestAnimationFrame(loop)}).observe(cv);
function moon(p){const c=Math.cos(2*Math.PI*p),rx=Math.abs(c)*R;
 x.globalAlpha=(.25+.75*(1-c)/2)*.85;x.drawImage(halo,-halo.width/2,-halo.width/2);x.globalAlpha=1;
 x.fillStyle="#0b0f18";x.beginPath();x.arc(0,0,R,0,7);x.fill();
 if(p>.01&&p<.99){x.save();if(p>.5){x.scale(-1,1);p=1-p}
  x.fillStyle="#E9E8F0";x.beginPath();x.arc(0,0,R,-Math.PI/2,Math.PI/2,false);
  if(c>0)x.ellipse(0,0,rx,R,0,Math.PI/2,-Math.PI/2,true);else x.ellipse(0,0,rx,R,0,Math.PI/2,Math.PI*1.5,false);
  x.fill();x.restore()}
 x.strokeStyle="rgba(238,237,243,.25)";x.lineWidth=k;x.beginPath();x.arc(0,0,R,0,7);x.stroke()}
function draw(t){x.clearRect(0,0,S,S);for(let i=0;i<12;i++){x.save();x.translate(C,C);x.rotate(i*Math.PI/6);x.translate(0,-226*k);moon(((i/12)+(still?0:t/T))%1);x.restore()}}
function loop(t){if(!vis)return;if(t-last>33){draw(t);last=t}if(!still)requestAnimationFrame(loop)}
draw(0);requestAnimationFrame(loop)})();

/* v16.10 Kotowa chapters: A tabs (default), B sticky jump bar, C highlights first (?kl=) */
(()=>{const bar=document.querySelector(".ktbar");if(!bar)return;const H=document.documentElement,q=new URLSearchParams(location.search).get("kl"),mode=q==="b"?q:"a";H.classList.add("kl-"+mode);if(mode==="a")H.classList.add("kl-c");const kb=new URLSearchParams(location.search).get("kb");H.classList.add("kb-"+(kb==="a"||kb==="b"?kb:"c"));
const chs=[...document.querySelectorAll(".ktch")],links=[...bar.querySelectorAll("a")],ES=H.lang==="es";
const mark=id=>links.forEach(l=>l.classList.toggle("on",l.dataset.ch===id));
const refresh=()=>{window.ScrollTrigger&&ScrollTrigger.refresh()};
const top=()=>{const y=bar.getBoundingClientRect().top+scrollY-(mode==="c"?70:56);scrollTo({top:y,behavior:"smooth"})};
const open=(id,go)=>{if(mode==="a"){chs.forEach(c=>c.classList.toggle("on",c.dataset.ch===id));chs.forEach(c=>c.querySelectorAll("[data-rv]").forEach(e=>{e.classList.add("in");e.style.opacity="";e.style.transform=""}));refresh();mark(id);if(go)top()}else{const c=chs.find(c=>c.dataset.ch===id);if(c){const y=c.getBoundingClientRect().top+scrollY-(mode==="b"?bar.offsetHeight+50:60);scrollTo({top:y,behavior:"smooth"})}mark(id)}};
links.forEach(l=>l.addEventListener("click",e=>{e.preventDefault();open(l.dataset.ch,true);history.replaceState(null,"","#"+l.dataset.ch)}));
if(mode==="a")chs.forEach((c,i)=>{const n=chs[i+1]||chs[0],nl=links.find(l=>l.dataset.ch===n.dataset.ch),b=document.createElement("button");b.type="button";b.className="ktnextch";b.innerHTML='<span class="type">'+(i+1<chs.length?(ES?"Siguiente capítulo":"Next chapter"):(ES?"Volver al inicio":"Back to the first chapter"))+'</span><b>'+nl.querySelector("span").lastChild.textContent+' →</b>';b.onclick=()=>open(n.dataset.ch,true);c.appendChild(b)});
if(mode==="b"){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)mark(e.target.dataset.ch)}),{rootMargin:"-45% 0px -50% 0px"});chs.forEach(c=>io.observe(c))}
if(mode==="a")chs.forEach(c=>{const secs=[...c.querySelectorAll(".sec")],rest=secs.slice(1);if(!rest.length)return;rest.forEach(s=>s.classList.add("ktmore"));const b=document.createElement("button");b.type="button";b.className="ktshow";b.innerHTML='<span class="type">'+(ES?"Ver el resto de la campaña":"See the rest of this campaign")+' · '+rest.length+(ES?" archivos":" files")+'</span><b>+</b>';b.onclick=()=>{c.classList.add("open");b.remove();refresh()};secs[0].after(b)});
const h=location.hash.slice(1);if(chs.some(c=>c.dataset.ch===h))setTimeout(()=>open(h,true),300);})();

/* v16.29: floating back-to-top arrow */
(()=>{const b=document.createElement("button");b.type="button";b.className="totop";b.setAttribute("aria-label",ES?"Volver arriba":"Back to top");
b.innerHTML='<svg class="ic" aria-hidden="true"><use href="#ia"/></svg>';document.body.appendChild(b);
const up=()=>b.classList.toggle("on",scrollY>innerHeight*.8);addEventListener("scroll",up,{passive:true});up();
b.addEventListener("click",()=>scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}))})();

/* v17.3: a click anywhere on the hero (outside its buttons) opens About */
(function(){var h=document.querySelector(".hero17:not(.nf404)");if(!h)return;h.addEventListener("click",function(e){if(e.target.closest("a,button,input"))return;location.href="about.html";});})();

/* v17.4 TEMPORARY: intro options switcher (remove once Amy picks) */
(function(){if(!document.querySelector(".hero17:not(.nf404)"))return;var cur=document.documentElement.getAttribute("data-pl")||"a";
var n={a:"Star",b:"Wheel",c:"Moon",d:"Shooting star",e:"Ink line"};
var d=document.createElement("div");d.className="plopt";d.innerHTML='<span>Intro</span>'+Object.keys(n).map(function(k){return '<a href="index.html?pl='+k+'"'+(k===cur?' aria-current="true"':'')+' title="'+n[k]+'">'+k.toUpperCase()+'</a>'}).join("");document.body.append(d);})();
