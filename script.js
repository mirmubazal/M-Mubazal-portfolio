// Smooth scroll to section
function scrollToProjects() {
    const projectsSection = document.getElementById('projects');
    projectsSection.scrollIntoView({ behavior: 'smooth' });
}

// Animate elements on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.2 });

// Select elements to animate
const animateCards = document.querySelectorAll('.project-card');
animateCards.forEach(card => observer.observe(card));

const aboutImage = document.querySelector('.profile-pic');
observer.observe(aboutImage);

// Floating animation for images
function floatAnimation(element, amplitude = 15, duration = 3000){
    let position = 0;
    let direction = 1;

    setInterval(() => {
        position += direction;
        if(position > amplitude || position < -amplitude) direction *= -1;
        element.style.transform = `translateY(${position}px)`;
    }, duration / (amplitude * 2));
}

// Start float animation
const floatingImages = document.querySelectorAll('.float');
floatingImages.forEach(img => floatAnimation(img, 15, 3000));

// Optional: typing effect for banner heading
function typeEffect(element, speed = 100){
    const text = element.innerText;
    element.innerText = '';
    let i = 0;
    const typing = setInterval(() => {
        element.innerText += text[i];
        i++;
        if(i >= text.length) clearInterval(typing);
    }, speed);
}

const bannerHeading = document.querySelector('.banner-content h1');
typeEffect(bannerHeading, 120);