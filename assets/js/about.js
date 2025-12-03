// About Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize About page components
    initStatsCounter();
    initTestimonialSlider();
    initTimelineAnimation();
    initPhotoGrid();
    initSkillBadges();
});

// Stats Counter Animation
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.target);
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    statNumbers.forEach(stat => {
        observer.observe(stat);
    });
}

function animateCounter(element, target) {
    const duration = 2000; // 2 seconds
    const start = parseInt(element.textContent);
    const increment = (target - start) / (duration / 16); // 60fps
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

// Testimonial Slider
function initTestimonialSlider() {
    const testimonials = document.querySelectorAll('.testimonial-item');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let autoSlideInterval;

    function showSlide(index) {
        // Hide all testimonials
        testimonials.forEach(testimonial => {
            testimonial.classList.remove('active');
        });
        dots.forEach(dot => {
            dot.classList.remove('active');
        });

        // Show current testimonial
        testimonials[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % testimonials.length;
        showSlide(currentSlide);
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopAutoSlide();
            showSlide(index);
            startAutoSlide();
        });
    });

    // Touch/swipe support for mobile
    let startX = 0;
    let endX = 0;

    const testimonialSlider = document.querySelector('.testimonials-slider');

    testimonialSlider.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        stopAutoSlide();
    });

    testimonialSlider.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        handleSwipe();
        startAutoSlide();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        if (startX - endX > swipeThreshold) {
            // Swipe left - next slide
            currentSlide = (currentSlide + 1) % testimonials.length;
            showSlide(currentSlide);
        } else if (endX - startX > swipeThreshold) {
            // Swipe right - previous slide
            currentSlide = currentSlide === 0 ? testimonials.length - 1 : currentSlide - 1;
            showSlide(currentSlide);
        }
    }

    // Start auto-sliding
    startAutoSlide();
}

// Timeline Animation
function initTimelineAnimation() {
    const timelineItems = document.querySelectorAll('.timeline-item');

    const observerOptions = {
        threshold: 0.3
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                }, index * 200); // Stagger animation
            }
        });
    }, observerOptions);

    timelineItems.forEach(item => {
        observer.observe(item);
    });
}

// Photo Grid Interactions
function initPhotoGrid() {
    const gridItems = document.querySelectorAll('.grid-item');

    gridItems.forEach((item, index) => {
        // Stagger initial animation
        item.style.animationDelay = `${index * 0.1}s`;
        item.classList.add('fade-in');

        // 3D Tilt Effect
        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / centerY * -10;
            const rotateY = (x - centerX) / centerX * 10;

            item.style.transform = `scale(1.02) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        item.addEventListener('mouseleave', () => {
            item.style.transform = 'scale(1) rotateX(0deg) rotateY(0deg)';
        });

        // Click to expand (lightbox-like effect)
        item.addEventListener('click', () => {
            const overlay = item.querySelector('.grid-overlay');
            if (overlay.style.transform === 'translateY(0px)') {
                overlay.style.transform = 'translateY(100%)';
            } else {
                overlay.style.transform = 'translateY(0)';
            }
        });
    });
}

// Skill Badges Animation
function initSkillBadges() {
    const skillBadges = document.querySelectorAll('.skill-badge');

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                }, index * 100);
            }
        });
    }, observerOptions);

    skillBadges.forEach(badge => {
        observer.observe(badge);
    });
}

// Parallax Scrolling for About Page
function initParallaxScrolling() {
    const parallaxElements = document.querySelectorAll('.parallax');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;

        parallaxElements.forEach(el => {
            const rate = el.dataset.rate || 0.5;
            el.style.transform = `translateY(${scrolled * rate}px)`;
        });
    });
}

// Add loading animations
function addLoadingEffects() {
    const images = document.querySelectorAll('img');

    images.forEach(img => {
        img.addEventListener('load', () => {
            img.classList.add('loaded');
        });

        // Add loading class initially
        img.classList.add('loading');
    });
}

// Initialize parallax and loading effects
initParallaxScrolling();
addLoadingEffects();

// Add CSS for additional animations
const style = document.createElement('style');
style.textContent = `
    .timeline-item.animate-in .timeline-content {
        animation: slideInFromSide 0.8s ease-out forwards;
    }

    @keyframes slideInFromSide {
        from {
            opacity: 0;
            transform: translateX(-50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    .timeline-item:nth-child(even).animate-in .timeline-content {
        animation: slideInFromRight 0.8s ease-out forwards;
    }

    @keyframes slideInFromRight {
        from {
            opacity: 0;
            transform: translateX(50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    .skill-badge.animate-in {
        animation: fadeInUp 0.6s ease-out forwards;
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    img.loading {
        opacity: 0;
        transition: opacity 0.3s ease;
    }

    img.loaded {
        opacity: 1;
    }
`;
document.head.appendChild(style);
