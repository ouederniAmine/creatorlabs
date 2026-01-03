/**
 * Creator Labs - Main JavaScript
 * Handles all interactive functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all modules
    initNavigation();
    initMobileMenu();
    initSmoothScroll();
    initServiceTabs();
    initPortfolioFilter();
    initTestimonialCarousel();
    initFAQAccordion();
    initCounterAnimation();
    initScrollReveal();
    initContactForm();
    initTimelineScroll();
});

/**
 * Timeline Scroll Animation - Line follows scroll progress between stars
 */
function initTimelineScroll() {
    const timelineContainer = document.getElementById('timeline-container');
    const timelineProgress = document.querySelector('.timeline-progress');
    const stars = document.querySelectorAll('.timeline-star');
    
    if (!timelineContainer || !timelineProgress || stars.length < 2) return;
    
    // Get first and last star positions relative to container
    const firstStar = stars[0];
    const lastStar = stars[stars.length - 1];
    
    function updateTimeline() {
        const containerRect = timelineContainer.getBoundingClientRect();
        const firstStarRect = firstStar.getBoundingClientRect();
        const lastStarRect = lastStar.getBoundingClientRect();
        
        // Calculate positions relative to container
        const firstStarCenter = firstStarRect.top + firstStarRect.height / 2 - containerRect.top;
        const lastStarCenter = lastStarRect.top + lastStarRect.height / 2 - containerRect.top;
        const timelineHeight = lastStarCenter - firstStarCenter;
        
        // Position the timeline track and progress between first and last star
        const track = document.querySelector('.timeline-track');
        const progressContainer = document.querySelector('.timeline-progress-container');
        
        if (track && progressContainer) {
            track.style.top = `${firstStarCenter}px`;
            track.style.height = `${timelineHeight}px`;
            track.style.bottom = 'auto';
            
            progressContainer.style.top = `${firstStarCenter}px`;
            progressContainer.style.height = `${timelineHeight}px`;
            progressContainer.style.bottom = 'auto';
        }
        
        // Calculate scroll progress
        const viewportCenter = window.innerHeight / 2;
        const firstStarScreenPos = firstStarRect.top + firstStarRect.height / 2;
        const lastStarScreenPos = lastStarRect.top + lastStarRect.height / 2;
        
        // Progress from when first star reaches center to when last star reaches center
        let progress = 0;
        
        if (firstStarScreenPos <= viewportCenter) {
            // First star has passed center, start filling
            const totalDistance = firstStarScreenPos - lastStarScreenPos;
            const traveled = firstStarScreenPos - viewportCenter;
            progress = traveled / (firstStarScreenPos - lastStarScreenPos);
            progress = Math.min(Math.max(progress, 0), 1);
        }
        
        // Update the timeline progress height
        timelineProgress.style.height = `${progress * 100}%`;
    }
    
    window.addEventListener('scroll', updateTimeline);
    window.addEventListener('resize', updateTimeline);
    
    // Initial call after a short delay to ensure layout is complete
    setTimeout(updateTimeline, 100);
    updateTimeline();
}

/**
 * Navigation - Sticky header with background change on scroll
 */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const scrollThreshold = 50;

    function handleScroll() {
        if (window.scrollY > scrollThreshold) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial state
}

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const mobileLinks = mobileMenu.querySelectorAll('a');

    menuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
        mobileMenu.classList.toggle('open');

        // Toggle icon between hamburger and X
        if (mobileMenu.classList.contains('open')) {
            menuIcon.setAttribute('d', 'M6 18L18 6M6 6l12 12');
        } else {
            menuIcon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
        }
    });

    // Close menu when a link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.add('hidden');
            mobileMenu.classList.remove('open');
            menuIcon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
        });
    });
}

/**
 * Smooth Scroll for anchor links
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    const mobileMenu = document.getElementById('mobile-menu');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;

            e.preventDefault();
            
            const target = document.querySelector(href);
            if (target) {
                // Close mobile menu if open
                if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                }
                
                // Calculate position with navbar offset + extra padding
                const navbar = document.getElementById('navbar');
                const navHeight = navbar ? navbar.offsetHeight : 80;
                const extraPadding = 20; // Extra space for visual breathing room
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - extraPadding;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Service Tabs Switching
 */
function initServiceTabs() {
    const tabs = document.querySelectorAll('.service-tab');
    const contents = document.querySelectorAll('.service-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetId = this.getAttribute('data-tab');

            // Update active tab
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            // Show corresponding content
            contents.forEach(content => {
                if (content.id === targetId) {
                    content.classList.remove('hidden');
                    content.classList.add('active');
                } else {
                    content.classList.add('hidden');
                    content.classList.remove('active');
                }
            });
        });
    });
}

/**
 * Portfolio Filter
 */
function initPortfolioFilter() {
    const filters = document.querySelectorAll('.portfolio-filter');
    const items = document.querySelectorAll('.portfolio-item');

    filters.forEach(filter => {
        filter.addEventListener('click', function() {
            const category = this.getAttribute('data-filter');

            // Update active filter
            filters.forEach(f => f.classList.remove('active'));
            this.classList.add('active');

            // Filter items
            items.forEach(item => {
                const itemCategory = item.getAttribute('data-category');

                if (category === 'all' || itemCategory === category) {
                    item.classList.remove('hidden');
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                } else {
                    item.classList.add('hidden');
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                }
            });
        });
    });
}

/**
 * Testimonial Carousel
 */
function initTestimonialCarousel() {
    const carousel = document.getElementById('testimonial-carousel');
    const dots = document.querySelectorAll('.carousel-dot');
    const slides = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.getElementById('testimonial-prev');
    const nextBtn = document.getElementById('testimonial-next');
    let currentIndex = 0;
    let autoplayInterval;

    if (!carousel || slides.length === 0) return;

    function goToSlide(index) {
        // Handle wraparound
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        
        currentIndex = index;
        const offset = -index * 100;
        carousel.style.transform = `translateX(${offset}%)`;

        // Update dots
        dots.forEach((dot, i) => {
            if (i === index) {
                dot.classList.add('active');
                dot.classList.remove('bg-dark/20');
                dot.classList.add('bg-coral');
            } else {
                dot.classList.remove('active');
                dot.classList.remove('bg-coral');
                dot.classList.add('bg-dark/20');
            }
        });
    }

    function nextSlide() {
        goToSlide(currentIndex + 1);
    }

    function prevSlide() {
        goToSlide(currentIndex - 1);
    }

    // Arrow click handlers
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoplay();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoplay();
        });
    }

    // Dot click handlers
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
            resetAutoplay();
        });
    });

    // Autoplay
    function startAutoplay() {
        autoplayInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoplay() {
        clearInterval(autoplayInterval);
        startAutoplay();
    }

    startAutoplay();

    // Pause on hover
    carousel.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
    carousel.addEventListener('mouseleave', startAutoplay);
}

/**
 * FAQ Accordion
 */
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-icon');

        question.addEventListener('click', function() {
            const isOpen = !answer.classList.contains('hidden');

            // Close all other FAQs
            faqItems.forEach(otherItem => {
                const otherAnswer = otherItem.querySelector('.faq-answer');
                const otherIcon = otherItem.querySelector('.faq-icon');
                otherAnswer.classList.add('hidden');
                otherAnswer.classList.remove('open');
                otherIcon.classList.remove('rotated');
            });

            // Toggle current FAQ
            if (!isOpen) {
                answer.classList.remove('hidden');
                answer.classList.add('open');
                icon.classList.add('rotated');
            }
        });
    });
}

/**
 * Counter Animation
 */
function initCounterAnimation() {
    const counters = document.querySelectorAll('.counter');
    let animated = false;

    function animateCounters() {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += step;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };

            updateCounter();
        });
    }

    // Trigger when stats section is in view
    const statsSection = document.getElementById('stats');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                animateCounters();
            }
        });
    }, { threshold: 0.5 });

    if (statsSection) {
        observer.observe(statsSection);
    }
}

/**
 * Scroll Reveal Animation
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
}

/**
 * Contact Form Validation
 */
function initContactForm() {
    const form = document.getElementById('contact-form');

    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const service = document.getElementById('service').value;
        const message = document.getElementById('message').value.trim();

        // Validation
        let isValid = true;
        let errors = [];

        if (!name) {
            isValid = false;
            errors.push('Please enter your name');
        }

        if (!email) {
            isValid = false;
            errors.push('Please enter your email');
        } else if (!isValidEmail(email)) {
            isValid = false;
            errors.push('Please enter a valid email address');
        }

        if (!isValid) {
            alert(errors.join('\n'));
            return;
        }

        // Form is valid - show success message
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            alert('Thank you for your message! We\'ll get back to you soon.');
            form.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}

/**
 * Utility: Debounce function for performance
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
