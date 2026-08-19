// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const menu = document.querySelector('.menu');
    
    hamburger.addEventListener('click', function() {
        menu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!hamburger.contains(event.target) && !menu.contains(event.target)) {
            menu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
    
    // Form Submission Handlers
    const miniForm = document.querySelector('.mini-form');
    if (miniForm) {
        const createResumeBtn = miniForm.querySelector('button');
        createResumeBtn.addEventListener('click', function() {
            alert('Your resume is being generated! This feature will be available soon.');
        });
    }
    
    // Apply Now Button Handlers
    const applyButtons = document.querySelectorAll('.card .btn.primary');
    applyButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.textContent.trim() === 'Apply Now') {
                e.preventDefault();
                alert('You will be redirected to the application form. This feature will be available soon.');
            }
        });
    });
    
    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 70,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Animation on Scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.step, .card, .resume-content, .resume-preview');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Initial check and add scroll event listener
    animateOnScroll();
    window.addEventListener('scroll', animateOnScroll);
});