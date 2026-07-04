function openModal(id){
document.getElementById(id).style.display="flex";
}

function closeModal(id){
document.getElementById(id).style.display="none";
}

window.onclick=function(e){

document.querySelectorAll(".modal").forEach(modal=>{

if(e.target===modal){

modal.style.display="none";

}

});

}

// Floating Hearts

setInterval(()=>{

const heart=document.createElement("div");

heart.innerHTML="🤎";

heart.style.position="fixed";
heart.style.left=Math.random()*100+"vw";
heart.style.bottom="-30px";
heart.style.fontSize=(20+Math.random()*20)+"px";
heart.style.opacity=.7;
heart.style.animation="float 6s linear";

document.body.appendChild(heart);

setTimeout(()=>heart.remove(),6000);

},500);

const style=document.createElement("style");

style.innerHTML=`
@keyframes float{
0%{
transform:translateY(0);
opacity:1;
}
100%{
transform:translateY(-120vh);
opacity:0;
}
}
`;

document.head.appendChild(style);
window.onclick = function(event) {

    const modals = document.querySelectorAll(".modal");

    modals.forEach(function(modal){

        if(event.target === modal){
            modal.style.display = "none";
        }

    });

}