// Page Load Animation
window.addEventListener("load", () => {
    document.body.style.opacity = "1";
});


// Button Click Animation
document.querySelectorAll(".btn, button").forEach(btn => {

    btn.addEventListener("click", () => {

        btn.style.transform = "scale(0.95)";

        setTimeout(() => {
            btn.style.transform = "scale(1)";
        },150);

    });

});



// Dark / Light Mode

const themeToggle = document.getElementById("theme-toggle");

if(themeToggle){

    themeToggle.addEventListener("click",()=>{

        document.body.classList.toggle("light-mode");


        if(document.body.classList.contains("light-mode")){

            themeToggle.innerHTML="☀️";

        }
        else{

            themeToggle.innerHTML="🌙";

        }


    });

}




// Mobile Menu

const menuToggle=document.getElementById("menu-toggle");
const navbar=document.getElementById("navbar");


if(menuToggle && navbar){


    menuToggle.addEventListener("click",()=>{

        navbar.classList.toggle("active");

    });


}



// Typing Text Effect

const typing=document.getElementById("typing-text");


if(typing){


const roles=[

"Web Developer",

"Mobile App Developer",

"Cyber Security Enthusiast"

];


let index=0;


setInterval(()=>{


typing.textContent=roles[index];


index=(index+1)%roles.length;


},2000);


}




// Contact Form

const form=document.getElementById("contactForm");


if(form){


form.addEventListener("submit",(e)=>{


e.preventDefault();


alert("Thank you! Your message has been sent.");


form.reset();


});


}