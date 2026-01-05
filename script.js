/**
 * Godot AI Accelerator Landing Page
 * Interactive functionality with animations
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initScrollAnimations();
    initFAQ();
    initSmoothScroll();
    initTypingDemo();
});

/**
 * Scroll-triggered fade-in animations
 * Elements with .fade-in class will animate when scrolled into view
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger animations for elements in the same section
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

/**
 * FAQ Accordion
 * Toggles FAQ items open/closed
 */
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            // Close other open items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
        });
    });
}

/**
 * Smooth Scroll
 * Adds smooth scrolling to anchor links
 */
function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            if (href === '#') return;

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();

                const navHeight = document.querySelector('.nav').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Typing Demo Animation
 * Simulates a user typing a prompt and receiving AI response
 */
function initTypingDemo() {
    const promptElement = document.getElementById('typing-prompt');
    const cursorElement = document.getElementById('prompt-cursor');
    const aiResponse = document.getElementById('ai-response');

    if (!promptElement || !aiResponse) return;

    const promptText = "Create a main menu with play and settings buttons using SceneManager";

    let charIndex = 0;
    let hasTyped = false;

    // Create intersection observer to trigger typing when demo section is visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasTyped) {
                hasTyped = true;
                startTyping();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const demoSection = document.querySelector('.demo-section');
    if (demoSection) {
        observer.observe(demoSection);
    }

    function startTyping() {
        // Quick delay before starting
        setTimeout(() => {
            typeNextChar();
        }, 300);
    }

    function typeNextChar() {
        if (charIndex < promptText.length) {
            promptElement.textContent += promptText.charAt(charIndex);
            charIndex++;

            // Faster typing speed for better engagement
            const speed = 20 + Math.random() * 25;
            setTimeout(typeNextChar, speed);
        } else {
            // Typing complete, show AI response
            setTimeout(() => {
                cursorElement.style.display = 'none';
                showAIResponse();
            }, 500);
        }
    }

    function showAIResponse() {
        aiResponse.classList.add('visible');
    }
}

/**
 * Optional: Navbar scroll effect
 * Adds subtle background change on scroll
 */
(function initNavbarScroll() {
    const nav = document.querySelector('.nav');
    if (!nav) return;

    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            nav.style.background = 'rgba(10, 10, 11, 0.95)';
        } else {
            nav.style.background = 'rgba(10, 10, 11, 0.85)';
        }

        lastScroll = currentScroll;
    });
})();
