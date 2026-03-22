// ------------------------------
// TYPING EFFECT
// ------------------------------
const textArray = ["Full Stack Developer", "PHP Developer", "Web Designer"];
let i = 0;
let j = 0;
let currentText = "";
let isDeleting = false;

function type() {
    if (i < textArray.length) {

        if (!isDeleting && j <= textArray[i].length) {
            currentText = textArray[i].substring(0, j++);
        }

        if (isDeleting && j >= 0) {
            currentText = textArray[i].substring(0, j--);
        }

        document.getElementById("typing").innerHTML = currentText;

        if (j === textArray[i].length) isDeleting = true;
        if (j === 0 && isDeleting) {
            isDeleting = false;
            i++;
            if (i === textArray.length) i = 0;
        }
    }
    setTimeout(type, 100);
}
type();





// ------------------------------
// SCROLL REVEAL
// ------------------------------
function reveal() {
    let reveals = document.querySelectorAll(".reveal");

    for (let i = 0; i < reveals.length; i++) {
        let windowHeight = window.innerHeight;
        let elementTop = reveals[i].getBoundingClientRect().top;
        let elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}
window.addEventListener("scroll", reveal);
reveal();


// ------------------------------
// MODAL
// ------------------------------
function openModal(id){
    document.getElementById(id).style.display="flex";
}

function closeModal(id){
    document.getElementById(id).style.display="none";
}


// Animate skill bars on scroll
window.addEventListener('scroll', () => {
    const section = document.getElementById('skills');
    const top = section.getBoundingClientRect().top;
    const trigger = window.innerHeight - 100;

    if(top < trigger){
      const widths = [90, 85, 95, 80, 70, 60, 75, 80]; // PHP, MySQL, HTML/CSS, JS, React, Angular, jQuery, WordPress
      document.querySelectorAll('.fill').forEach((el, i) => {
        el.style.width = widths[i]+'%';
      });
    }
});

// Pie Chart
const ctx = document.getElementById('skillPie').getContext('2d');
new Chart(ctx, {
    type: 'doughnut',
    data: {
        labels: ['PHP','MySQL','HTML/CSS','JavaScript','React','Angular','jQuery','WordPress'],
        datasets:[{
            data: [90,85,95,80,70,60,75,80],
            backgroundColor:['#ff4d5a','#ffa500','#00bfff','#32cd32','#9932cc','#ff69b4','#00ced1','#ffd700'],
            borderWidth:1
        }]
    },
    options:{
        responsive:true,
        plugins:{legend:{position:'bottom', labels:{color:'white'}}}
    }
});

window.addEventListener("scroll", animateSkills);
animateSkills(); // trigger on page load

// ------------------------------
// PIE CHART USING CHART.JS
// ------------------------------
const pieCanvas = document.getElementById("skillPie");
if(pieCanvas){
    const ctx = pieCanvas.getContext("2d");
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['PHP','MySQL','HTML/CSS','JavaScript'],
            datasets:[{
                data: [90, 85, 95, 80],
                backgroundColor:['#ff4d5a','#ffa500','#00bfff','#32cd32'],
                borderWidth:1
            }]
        },
        options:{
            responsive:true,
            plugins:{
                legend:{position:'bottom', labels:{color:'white'}}
            }
        }
    });
}