// Typing Animation
const textArray = ["Frontend Developer", "UI Designer", "JavaScript Enthusiast"];
let typingElement = document.getElementById("typing");
let textIndex = 0;
let charIndex = 0;

function typeEffect(){
    if(charIndex < textArray[textIndex].length){
        typingElement.textContent += textArray[textIndex][charIndex];
        charIndex++;
        setTimeout(typeEffect,100);
    } else {
        setTimeout(eraseEffect,1500);
    }
}

function eraseEffect(){
    if(charIndex > 0){
        typingElement.textContent = textArray[textIndex].substring(0,charIndex-1);
        charIndex--;
        setTimeout(eraseEffect,50);
    } else {
        textIndex = (textIndex+1)%textArray.length;
        setTimeout(typeEffect,200);
    }
}

typeEffect();

// Theme Toggle
document.getElementById("themeToggle").onclick = () =>{
    document.body.classList.toggle("light");
};

// Project Filter
const filterButtons = document.querySelectorAll(".filter-buttons button");
const projects = document.querySelectorAll(".project-card");

filterButtons.forEach(button=>{
    button.addEventListener("click",()=>{
        document.querySelector(".filter-buttons .active").classList.remove("active");
        button.classList.add("active");
        const filter = button.getAttribute("data-filter");

        projects.forEach(project=>{
            if(filter==="all" || project.getAttribute("data-category")===filter){
                project.style.display="block";
            } else {
                project.style.display="none";
            }
        });
    });
});

// Contact Form
document.getElementById("contactForm").addEventListener("submit",function(e){
    e.preventDefault();
    alert("Message Sent Successfully!");
});