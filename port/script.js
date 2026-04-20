// ---------- STUDENT DETAILS ----------
const student = {
    name: "Kanna Thanish",
    role: "Student | Web Developer | Learner",
    email: "pothankarthanishkumar@gmail.com",
    github: "https://github.com/Thanish-1323"
};


// ---------- SKILLS ----------
const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "Python",
    "C Programming"
];


// ---------- PROJECTS ----------
const projects = [

{
title: "Digital Clock",
description: "A real-time clock built using JavaScript.",
link: "DIGITAL/index.html"
},

{
title: "Number Guessing Game",
description: "A game where users guess a random number.",
link: "NUMBER/index.html"
},

{
title: "Simple Calculator",
description: "A calculator using JavaScript DOM functions.",
link: "CALCI/index.html"
},

{
title: "Weather Report App",
description: "Weather application that shows real-time weather of any city.",
link: "WEATHER/index.html"
}

];


// ---------- DOM ELEMENTS ----------
const headerName = document.querySelector("header h1");
const headerRole = document.querySelector("header p");

const skillsSection = document.getElementById("skills");
const projectsSection = document.getElementById("projects");
const contactSection = document.getElementById("contact");


// ---------- HEADER ----------
headerName.textContent = student.name;
headerRole.textContent = student.role;


// ---------- SKILLS GENERATOR ----------
skills.forEach(skill => {

const skillBox = document.createElement("div");
skillBox.classList.add("skill-box");
skillBox.textContent = skill;

skillsSection.appendChild(skillBox);

});


// ---------- PROJECTS GENERATOR ----------
projects.forEach(project => {

const projectCard = document.createElement("div");
projectCard.classList.add("project");

projectCard.innerHTML = `
<h3>${project.title}</h3>
<p>${project.description}</p>
<button class="view-btn">View Project</button>
`;

projectsSection.appendChild(projectCard);

// button click event
projectCard.querySelector(".view-btn").addEventListener("click", () => {

window.open(project.link, "_blank");

});

});


// ---------- CONTACT SECTION ----------
contactSection.innerHTML += `
<p>Email: <a href="mailto:${student.email}">${student.email}</a></p>
<p>GitHub: <a href="${student.github}" target="_blank">${student.github}</a></p>
`;


// ---------- BUTTON ----------
document.getElementById("contactBtn").addEventListener("click", function(){

alert("Hello! Thanks for visiting my portfolio 😊");

});