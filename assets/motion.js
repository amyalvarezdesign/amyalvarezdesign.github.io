/* v17 motion: simple and calm. Content fades up as it enters; nothing else moves on its own.
   The hero name rises in with CSS (see site.css v17), so it works without this file too. */
(()=>{
if(!document.documentElement.classList.contains("gsap"))return;
const g=window.gsap;g.registerPlugin(ScrollTrigger);
const rv=[...document.querySelectorAll("[data-rv]")];
g.set(rv,{autoAlpha:0,y:24});
ScrollTrigger.batch(rv,{start:"top 94%",once:true,
 onEnter:b=>g.to(b,{autoAlpha:1,y:0,duration:.9,ease:"power2.out",stagger:.08,overwrite:true,onComplete(){b.forEach(el=>el.classList.add("in"))}})});
addEventListener("load",()=>ScrollTrigger.refresh());
})();
