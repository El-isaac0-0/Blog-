const music =
document.getElementById("music");

const btn =
document.querySelector(".music-btn");

let playing=false;

btn.addEventListener("click",()=>{

if(!playing){

music.play();

btn.innerHTML="❚❚";

playing=true;

}else{

music.pause();

btn.innerHTML="♫";

playing=false;

}

});