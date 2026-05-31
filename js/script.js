// LOADER

window.addEventListener("load",()=>{

  setTimeout(()=>{

    document.getElementById("loader")
    .style.display="none";

  },1500);

});

// CURSOR GLOW

const glow=
document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

  glow.style.left=e.clientX+"px";
  glow.style.top=e.clientY+"px";

});

// MUSIC

const musicBtn=
document.getElementById("musicBtn");

const music=
document.getElementById("bgMusic");

let playing=false;

musicBtn.addEventListener("click",()=>{

  if(!playing){

    music.play();

    playing=true;

    musicBtn.innerHTML=
    '<i class="fa-solid fa-pause"></i>';

  }

  else{

    music.pause();

    playing=false;

    musicBtn.innerHTML=
    '<i class="fa-solid fa-music"></i>';

  }

});

// GSAP HERO

gsap.from(".hero-left",{

  x:-100,
  opacity:0,
  duration:1.5

});

gsap.from(".robot",{

  scale:0.5,
  opacity:0,
  duration:2

});

gsap.from(".hero-right",{

  x:100,
  opacity:0,
  duration:1.5

});
/* ========================= */
/* SPOTLIGHT */
/* ========================= */

const spotlight =
document.querySelector(".spotlight");

document.addEventListener("mousemove",(e)=>{

  spotlight.style.left =
  e.clientX + "px";

  spotlight.style.top =
  e.clientY + "px";

});

/* ========================= */
/* TILT */
/* ========================= */

VanillaTilt.init(

document.querySelectorAll(".glass:not(.navbar)"),

{
  max:10,
  speed:400,
  glare:true,
  "max-glare":0.15
}
);

/* ========================= */
/* MAGNETIC BUTTONS */
/* ========================= */

const magnetic =
document.querySelectorAll("button");

magnetic.forEach(btn=>{

  btn.addEventListener("mousemove",(e)=>{

    const rect =
    btn.getBoundingClientRect();

    const x =
    e.clientX -
    rect.left -
    rect.width/2;

    const y =
    e.clientY -
    rect.top -
    rect.height/2;

    btn.style.transform =
    `translate(${x*0.15}px,
    ${y*0.15}px)`;

  });

  btn.addEventListener("mouseleave",()=>{

    btn.style.transform =
    "translate(0,0)";

  });

});

/* ========================= */
/* GSAP */
/* ========================= */

gsap.registerPlugin(ScrollTrigger);

/* HERO */

gsap.from(".hero-left",{

  x:-120,
  opacity:0,
  duration:1.5

});

gsap.from(".hero-right",{

  x:120,
  opacity:0,
  duration:1.5

});

gsap.from(".robot",{

  scale:0.5,
  opacity:0,
  duration:2

});

/* SCROLL REVEAL */

gsap.utils.toArray(".glass").forEach(card=>{

  gsap.from(card,{

    scrollTrigger:{
      trigger:card,
      start:"top 85%"
    },

    y:80,
    opacity:0,
    duration:1

  });

});

/* PARALLAX */

gsap.to(".robot",{

  y:-30,
  repeat:-1,
  yoyo:true,
  duration:3,
  ease:"power1.inOut"

});
/* SECTION FADE */

gsap.utils.toArray("section").forEach(section=>{

  gsap.from(section,{

    scrollTrigger:{
      trigger:section,
      start:"top 80%"
    },

    opacity:0,
    y:80,
    duration:1.2

  });

});
