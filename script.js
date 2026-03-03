// Main JavaScript file for dynamic interactions

document.addEventListener('DOMContentLoaded', function() {
    console.log("Website Loaded");

    // Example of a simple dynamic effect: Fade in elements on scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => {
        el.style.opacity = 0; // Start hidden
        el.style.transition = 'opacity 1s ease-in-out';
        observer.observe(el);
    });
});

// Add 'visible' class style dynamically if not present in CSS
const style = document.createElement('style');
style.innerHTML = `
    .visible {
        opacity: 1 !important;
    }
`;
document.head.appendChild(style);
