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
    
    // Contact form animation
    gsap.fromTo('.contact-form',
        {
            opacity: 0,
            y: 30
        },
        {
            opacity: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
                trigger: '.contact-form',
                start: 'top 70%'
            }
        }
    );
    
    // Contact form submission (matching the working example exactly)
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            console.log("Form submission started");
            
            // Basic validation
            const form = this;
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    field.style.borderColor = '#e53e3e';
                    isValid = false;
                    console.log("Invalid field:", field.name);
                } else {
                    field.style.borderColor = '#cbd5e0';
                }
            });
            
            if (isValid) {
                console.log("Form is valid, preparing to submit");
                
                // Update button state
                const submitBtn = form.querySelector('button[type="submit"]');
                const originalBtnText = submitBtn.innerHTML;
                submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
                submitBtn.disabled = true;
                
                // Use XMLHttpRequest exactly like the working example
                const xhr = new XMLHttpRequest();
                xhr.open('POST', 'https://n8n.bebo.studio/webhook/3d5f5e4f-3468-4571-9e62-c93a6cbb4b44', true);
            
            xhr.onload = function() {
                console.log("Response received:", xhr.status);
                if (xhr.status >= 200 && xhr.status < 300) {
                    console.log("Success response:", xhr.responseText);
                    formMessage.innerHTML = '<div class="success-message"><i class="fas fa-check-circle"></i> Thank you for your message. We will get back to you soon!</div>';
                    formMessage.style.display = 'block';
                    contactForm.reset();
                } else {
                    console.error("Error response:", xhr.status, xhr.statusText, xhr.responseText);
                    formMessage.innerHTML = '<div class="error-message"><i class="fas fa-exclamation-circle"></i> Sorry, there was an error sending your message. Please try again.</div>';
                    formMessage.style.display = 'block';
                }
                // Reset button state
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
            };
            
            xhr.onerror = function() {
                console.error("Network error occurred");
                formMessage.innerHTML = '<div class="error-message"><i class="fas fa-exclamation-circle"></i> Network error. Please check your connection and try again.</div>';
                formMessage.style.display = 'block';
                // Reset button state
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
            };
            
            try {
                // EXACTLY like the working example - FormData with no headers
                const formData = new FormData(form);
                
                console.log("Form data prepared, sending request...");
                
                // Log form data (for debugging)
                for (let pair of formData.entries()) {
                    console.log(pair[0] + ': ' + pair[1]);
                }
                
                // Send FormData - DO NOT set any headers
                xhr.send(formData);
            } catch (error) {
                console.error("Error preparing form data:", error);
                formMessage.innerHTML = '<div class="error-message"><i class="fas fa-exclamation-circle"></i> Error preparing data: ' + error.message + '</div>';
                formMessage.style.display = 'block';
                // Reset button state
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
            }
            }
        });
    }
    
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

// Test webhook function for debugging
window.testWebhook = async function() {
    console.log("=== STARTING WEBHOOK TEST ===");
    
    const testData = {
        fullName: "Test User",
        email: "test@example.com",
        phone: "1234567890",
        companyName: "Test Company",
        message: "This is a test message"
    };
    
    console.log("Test data:", testData);
    
    // Test 1: Using fetch with JSON
    console.log("\n--- TEST 1: Fetch with JSON ---");
    try {
        const response1 = await fetch('https://n8n.bebo.studio/webhook-test/3d5f5e4f-3468-4571-9e62-c93a6cbb4b44', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(testData)
        });
        console.log("JSON Response:", response1.status, await response1.text());
    } catch (error) {
        console.error("JSON Error:", error);
    }
    
    // Test 2: Using fetch with URL-encoded
    console.log("\n--- TEST 2: Fetch with URL-encoded ---");
    try {
        const params = new URLSearchParams(testData);
        const response2 = await fetch('https://n8n.bebo.studio/webhook-test/3d5f5e4f-3468-4571-9e62-c93a6cbb4b44', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: params.toString()
        });
        console.log("URL-encoded Response:", response2.status, await response2.text());
    } catch (error) {
        console.error("URL-encoded Error:", error);
    }
    
    // Test 3: Using FormData
    console.log("\n--- TEST 3: FormData ---");
    try {
        const formData = new FormData();
        Object.keys(testData).forEach(key => {
            formData.append(key, testData[key]);
        });
        
        const response3 = await fetch('https://n8n.bebo.studio/webhook-test/3d5f5e4f-3468-4571-9e62-c93a6cbb4b44', {
            method: 'POST',
            body: formData
        });
        console.log("FormData Response:", response3.status, await response3.text());
    } catch (error) {
        console.error("FormData Error:", error);
    }
    
    // Test 4: Manual URL encoding
    console.log("\n--- TEST 4: Manual URL encoding ---");
    try {
        const manualEncoded = 'fullName=Test%20User&email=test@example.com&phone=1234567890&companyName=Test%20Company&message=This%20is%20a%20test%20message';
        const response4 = await fetch('https://n8n.bebo.studio/webhook-test/3d5f5e4f-3468-4571-9e62-c93a6cbb4b44', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: manualEncoded
        });
        console.log("Manual encoded Response:", response4.status, await response4.text());
    } catch (error) {
        console.error("Manual encoded Error:", error);
    }
    
    console.log("\n=== TEST COMPLETE ===");
    console.log("Check n8n to see which format(s) received data correctly");
};