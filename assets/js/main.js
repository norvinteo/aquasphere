// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
    
    // Close mobile menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = target.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Active navigation link on scroll
    const sections = document.querySelectorAll('section');
    
    function setActiveNav() {
        const scrollPosition = window.pageYOffset + navbar.offsetHeight + 50;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', setActiveNav);
    setActiveNav();
    
    // GSAP Animations
    gsap.registerPlugin(ScrollTrigger);
    
    // Hero animations
    gsap.timeline()
        .to('.hero-logo', {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.2,
            ease: 'power3.out'
        })
        .to('.hero-title', {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power2.out'
        }, '-=0.6')
        .to('.hero-subtitle', {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power2.out'
        }, '-=0.7')
        .to('.hero .btn-primary', {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: 'back.out(1.7)'
        }, '-=0.5')
        .to('.scroll-indicator', {
            opacity: 0.8,
            duration: 1,
            ease: 'power2.out'
        }, '-=0.3');
    
    // Floating animation for hero logo
    gsap.to('.hero-logo', {
        y: -10,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut'
    });
    
    // Section animations on scroll
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.fromTo(header, 
            {
                opacity: 0,
                y: 30
            },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                scrollTrigger: {
                    trigger: header,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });
    
    // About section animations
    gsap.fromTo('.about-hero-content', 
        {
            opacity: 0,
            x: -50
        },
        {
            opacity: 1,
            x: 0,
            duration: 1,
            scrollTrigger: {
                trigger: '.about-hero-content',
                start: 'top 70%'
            }
        }
    );
    
    gsap.utils.toArray('.key-point').forEach((point, index) => {
        gsap.fromTo(point,
            {
                opacity: 0,
                y: 20,
                rotation: -10
            },
            {
                opacity: 1,
                y: 0,
                rotation: 0,
                duration: 0.8,
                delay: index * 0.2,
                scrollTrigger: {
                    trigger: '.key-points',
                    start: 'top 70%'
                }
            }
        );
    });
    
    // Service cards animation
    gsap.utils.toArray('.service-card').forEach((card, index) => {
        gsap.fromTo(card,
            {
                opacity: 0,
                y: 50,
                rotationY: -30
            },
            {
                opacity: 1,
                y: 0,
                rotationY: 0,
                duration: 1,
                delay: index * 0.2,
                scrollTrigger: {
                    trigger: '.services-grid',
                    start: 'top 70%'
                }
            }
        );
        
        // Hover effect removed - using CSS transitions instead
    });
    
    // Stats counter animation
    const stats = document.querySelectorAll('.stat-number');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                const increment = target / 50;
                let current = 0;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        entry.target.textContent = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        entry.target.textContent = target + (entry.target.parentElement.querySelector('.stat-label').textContent.includes('%') ? '%' : '+');
                    }
                };
                
                updateCounter();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    stats.forEach(stat => statsObserver.observe(stat));
    
    // Value cards animation
    gsap.utils.toArray('.value-card').forEach((card, index) => {
        gsap.fromTo(card,
            {
                opacity: 0,
                y: 50,
                scale: 0.9
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                delay: index * 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.value-grid',
                    start: 'top 75%'
                }
            }
        );
    });
    
    // Trust section animation
    gsap.fromTo('.trust-section',
        {
            opacity: 0,
            y: 30
        },
        {
            opacity: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
                trigger: '.trust-section',
                start: 'top 80%'
            }
        }
    );
    
    // Contact items animation
    gsap.utils.toArray('.contact-item').forEach((item, index) => {
        gsap.fromTo(item,
            {
                opacity: 0,
                x: -30
            },
            {
                opacity: 1,
                x: 0,
                duration: 0.8,
                delay: index * 0.1,
                scrollTrigger: {
                    trigger: '.contact-info',
                    start: 'top 70%'
                }
            }
        );
    });
    
    // Parallax effect for hero background
    gsap.to('.wave-overlay', {
        yPercent: 50,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });
    
    // Particle effect (optional - subtle bubbles)
    function createBubble() {
        const bubble = document.createElement('div');
        bubble.style.cssText = `
            position: absolute;
            width: ${Math.random() * 6 + 2}px;
            height: ${Math.random() * 6 + 2}px;
            background-color: rgba(0, 92, 136, ${Math.random() * 0.2 + 0.1});
            border-radius: 50%;
            bottom: -20px;
            left: ${Math.random() * 100}%;
            pointer-events: none;
        `;
        
        document.querySelector('.hero').appendChild(bubble);
        
        gsap.to(bubble, {
            y: -window.innerHeight - 100,
            x: (Math.random() - 0.5) * 200,
            duration: Math.random() * 10 + 10,
            ease: 'none',
            onComplete: () => bubble.remove()
        });
    }
    
    // Create bubbles periodically
    setInterval(createBubble, 2000);
    
    // Reduce motion for accessibility
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
        gsap.globalTimeline.timeScale(0);
        ScrollTrigger.getAll().forEach(st => st.kill());
    }
});

// Image loading handling
document.querySelectorAll('img').forEach(img => {
    // Remove any transform styles that might be interfering
    img.style.transform = '';
    
    if (img.complete) {
        img.classList.add('loaded');
    } else {
        img.addEventListener('load', function() {
            this.classList.add('loaded');
            // Ensure transform is reset after load
            this.style.transform = '';
        });
        img.addEventListener('error', function() {
            console.error('Failed to load image:', this.src);
            this.classList.add('loaded'); // Still fade in even if error
        });
    }
});

// About section animations
gsap.fromTo('.about-hero-visual',
    {
        opacity: 0,
        x: 50,
        scale: 0.9
    },
    {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 1,
        scrollTrigger: {
            trigger: '.about-hero-visual',
            start: 'top 70%'
        }
    }
);

// Value propositions animation
gsap.utils.toArray('.value-prop').forEach((prop, index) => {
    gsap.fromTo(prop,
        {
            opacity: 0,
            y: 30,
            scale: 0.9
        },
        {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            delay: index * 0.15,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.about-values',
                start: 'top 75%'
            }
        }
    );
});

// Philosophy cards animation
gsap.utils.toArray('.philosophy-card').forEach((card, index) => {
    gsap.fromTo(card,
        {
            opacity: 0,
            y: 40,
            scale: 0.9
        },
        {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            delay: index * 0.1,
            ease: 'back.out(1.2)',
            scrollTrigger: {
                trigger: '.philosophy-cards',
                start: 'top 80%'
            }
        }
    );
});

// Floating card animation
gsap.fromTo('.floating-card',
    {
        opacity: 0,
        scale: 0
    },
    {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        delay: 1.2,
        ease: 'back.out(1.7)',
        scrollTrigger: {
            trigger: '.about-hero-visual',
            start: 'top 60%'
        }
    }
);

// Service images parallax effect - REMOVED
// Parallax effect disabled per user request

// Contact background parallax - REMOVED
// Parallax effect disabled to prevent gap issues

// Loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});