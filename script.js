// ================================
// PORTFOLIO DARK / LIGHT MODE
// ================================

const themeToggle = document.getElementById("themeToggle");

// Check if the user previously selected dark mode
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
}

// Change theme when the button is clicked
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    const isDarkMode = document.body.classList.contains("dark");

    // Save the selected theme
    if (isDarkMode) {
        localStorage.setItem("portfolio-theme", "dark");
        themeToggle.textContent = "☀️";
    } else {
        localStorage.setItem("portfolio-theme", "light");
        themeToggle.textContent = "🌙";
    }
});

// ================================
// SCROLL ANIMATIONS
// ================================

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all cards, timeline items, and sections
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.card, .skill-card, .project-card, .timeline-item');
    animateElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
});

// ================================
// NAVBAR SCROLL EFFECT
// ================================

const navbar = document.querySelector('.navbar');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ================================
// SMOOTH SCROLL WITH OFFSET
// ================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ================================
// INTERACTIVE SKILL CARDS
// ================================

const skillCards = document.querySelectorAll('.skill-card');
skillCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
    
    card.addEventListener('click', () => {
        card.style.animation = 'pulse 0.5s ease';
        setTimeout(() => {
            card.style.animation = '';
        }, 500);
    });
});

// ================================
// PROJECT CARD EXPAND
// ================================

const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('click', () => {
        projectCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
    });
});

// ================================
// TYPING EFFECT FOR HERO
// ================================

const heroTitle = document.querySelector('.hero h2');
if (heroTitle) {
    const originalText = heroTitle.textContent;
    heroTitle.textContent = '';
    let charIndex = 0;

    function typeText() {
        if (charIndex < originalText.length) {
            heroTitle.textContent += originalText.charAt(charIndex);
            charIndex++;
            setTimeout(typeText, 100);
        }
    }

    // Start typing after a small delay
    setTimeout(typeText, 500);
}

// ================================
// PARALLAX EFFECT ON AVATAR
// ================================

const avatar = document.querySelector('.avatar-wrap');
if (avatar) {
    window.addEventListener('mousemove', (e) => {
        const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
        avatar.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
}

// ================================
// SCROLL PROGRESS INDICATOR
// ================================

const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--primary), var(--primary-dark));
    width: 0%;
    z-index: 1000;
    transition: width 0.1s ease;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
});

// ================================
// INTERACTIVE TAG HOVER EFFECTS
// ================================

const tags = document.querySelectorAll('.tags span');
tags.forEach(tag => {
    tag.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px) scale(1.05)';
    });
    
    tag.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ================================
// COUNT UP ANIMATION FOR NUMBERS
// ================================

function animateNumber(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Animate project numbers when they come into view
const projectNumbers = document.querySelectorAll('.project-number');
const numberObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            const number = parseInt(entry.target.textContent);
            entry.target.textContent = '00';
            animateNumber(entry.target, number, 1000);
            entry.target.dataset.animated = 'true';
        }
    });
}, { threshold: 0.5 });

projectNumbers.forEach(num => numberObserver.observe(num));

// ================================
// EASTER EGG - CLICK LOGO 5 TIMES
// ================================

const logo = document.querySelector('.logo');
let clickCount = 0;

logo.addEventListener('click', (e) => {
    e.preventDefault();
    clickCount++;
    
    if (clickCount === 5) {
        document.body.style.animation = 'pulse 1s ease';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 1000);
        
        // Show a fun message
        const message = document.createElement('div');
        message.textContent = '🎉 You found the secret! 🎉';
        message.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: var(--primary);
            color: white;
            padding: 30px 50px;
            border-radius: 20px;
            font-size: 1.5rem;
            font-weight: bold;
            z-index: 10000;
            animation: fadeIn 0.5s ease;
            box-shadow: 0 20px 60px rgba(108, 92, 231, 0.5);
        `;
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.remove();
            clickCount = 0;
        }, 3000);
    }
});