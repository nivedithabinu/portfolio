const roles = [
    "Data Science Enthusiast",
    "Generative AI Explorer", 
    "Full-Stack Developer",
    "ML Engineer in Progress",
    "Open Source Contributor"
];

const typedText = document.querySelector('.typed-text');

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
        typedText.textContent = currentRole.substring(0, charIndex-1);
        charIndex--;
    }

    else {
        typedText.textContent = currentRole.substring(0, charIndex+1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentRole.length) {
        setTimeout(() => {
            isDeleting = true;
            type();
        }, 1000);

        return;
    }

    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex+1) % roles.length;
    }

    const speed = isDeleting ? 60 : 100;

    setTimeout(type, speed);
}

document.addEventListener('DOMContentLoaded', type);

const counters = document.querySelectorAll('.stat-number');
const countUp = (el) => {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 1500;
    const steps = 60;
    const incr = target/steps;

    let current = 0;

    const timer = setInterval(() => {
        current = current + incr;
        if (current >= target) {
            el.textContent = target;
            clearInterval(timer);
        }

        else {
            el.textContent = Math.floor(current);
        }
    }, duration/steps);
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            counters.forEach(counter => countUp(counter));
            observer.disconnect();
        }
    });
}, {
    threshold: 0.3
});

const about = document.querySelector('#about');
if (about)
    observer.observe(about);