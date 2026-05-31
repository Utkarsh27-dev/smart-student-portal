const themeBtn =
document.getElementById("themeBtn");

let light=false;

/* TOGGLE */

themeBtn.addEventListener("click",()=>{

  document.body.classList.toggle("light-theme");

  light=!light;

  if(light){

    themeBtn.innerHTML=
    `<i class="fa-solid fa-sun"></i>`;

  }

  else{

    themeBtn.innerHTML=
    `<i class="fa-solid fa-moon"></i>`;

  }

});