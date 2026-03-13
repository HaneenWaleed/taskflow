var nav=document.getElementById("header");

window.onscroll=function(){
    if(window.scrollY>=20){
        nav.style.backgroundColor="rgba(255, 255, 255, 0.6)";
        nav.style.backdropFilter = "blur(12px)";
        nav.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)";
    }else {
        nav.style.backgroundColor="#f8f9fc";
        nav.style.backdropFilter = "blur(0px)";
        nav.style.boxShadow = "none";
    }
}

const bar = document.querySelector(".bar");
const navLinks = document.querySelector(".nav ul");

bar.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});