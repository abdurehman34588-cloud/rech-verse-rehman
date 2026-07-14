/**
 * Tech Verse Rehman Portfolio JS
 * Author: Antigravity AI
 * Description: Interactive frontend functions, animations, validation, and theme toggling.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. INITIALIZATION & LOADER
    // ==========================================
    const loader = document.getElementById('loader-wrapper');
    window.addEventListener('load', () => {
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }
    });
    // Fallback: remove loader if window load takes too long
    setTimeout(() => {
        if (loader && loader.style.display !== 'none') {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }
    }, 3000);

    // ==========================================
    // 2. THEME TOGGLE (LIGHT / DARK)
    // ==========================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme');

    // Default is Dark, so check if saved preference is Light
    if (currentTheme === 'light') {
        document.body.classList.add('light-theme');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('light-theme');
            let theme = 'dark';
            if (document.body.classList.contains('light-theme')) {
                theme = 'light';
            }
            localStorage.setItem('theme', theme);
        });
    }

    // ==========================================
    // 3. SCROLL PROGRESS & STICKY NAVBAR & BACK-TO-TOP
    // ==========================================
    const scrollProgress = document.getElementById('scroll-progress');
    const navbar = document.querySelector('.navbar');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolledVal = (scrollTop / docHeight) * 100;
        
        // Update Scroll Progress Bar
        if (scrollProgress) {
            scrollProgress.style.width = scrolledVal + '%';
        }

        // Sticky Navbar state
        if (navbar) {
            if (scrollTop > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        // Back-To-Top button visibility
        if (backToTopBtn) {
            if (scrollTop > 500) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }
    });

    // Back-To-Top Click Event
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ==========================================
    // 4. MOBILE NAVIGATION MENU
    // ==========================================
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            const icon = menuToggle.querySelector('i');
            if (navMenu.classList.contains('open')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu && navMenu.classList.contains('open')) {
                navMenu.classList.remove('open');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    });

    // ==========================================
    // 5. ACTIVE NAV-LINK HIGHLIGHT ON SCROLL
    // ==========================================
    const sections = document.querySelectorAll('section[id]');
    
    function highlightActiveLink() {
        const scrollPosition = window.scrollY + 120; // Offset for navbar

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
    window.addEventListener('scroll', highlightActiveLink);

    // ==========================================
    // 6. HERO BACKGROUND PARTICLES GENERATOR
    // ==========================================
    const particlesContainer = document.getElementById('hero-particles');
    if (particlesContainer) {
        const particleCount = 20;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('hero-particle');
            
            // Random styling parameters
            const size = Math.random() * 8 + 4; // 4px to 12px
            const left = Math.random() * 100; // 0% to 100%
            const duration = Math.random() * 15 + 10; // 10s to 25s
            const delay = Math.random() * 10; // 0s to 10s
            
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.left = left + '%';
            particle.style.animationDuration = duration + 's';
            particle.style.animationDelay = '-' + delay + 's';
            
            particlesContainer.appendChild(particle);
        }
    }

    // ==========================================
    // 7. SCROLL REVEAL ANIMATIONS
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal-element');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // ==========================================
    // 8. ANIMATED STATS COUNTERS
    // ==========================================
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersTriggered = false;

    function animateCounters() {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            const count = parseInt(stat.innerText, 10);
            
            // Speed settings
            const speed = 200; // lower means faster duration
            const increment = target / speed;

            const updateCount = () => {
                const current = parseInt(stat.innerText, 10);
                if (current < target) {
                    const nextVal = Math.ceil(current + increment);
                    if (nextVal > target) {
                        stat.innerText = formatNumber(target);
                    } else {
                        stat.innerText = nextVal;
                        setTimeout(updateCount, 1);
                    }
                } else {
                    stat.innerText = formatNumber(target);
                }
            };
            updateCount();
        });
    }

    function formatNumber(num) {
        if (num >= 1000) {
            return (num / 1000).toFixed(0) + 'K+';
        }
        return num;
    }

    // IntersectionObserver for stats triggers
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersTriggered) {
                    countersTriggered = true;
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.3
        });
        statsObserver.observe(statsSection);
    }

    // ==========================================
    // 9. AI TOOLS CATEGORY FILTERING
    // ==========================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const toolCards = document.querySelectorAll('.tool-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active state from other tabs
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            toolCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Hide animation with opacity
                card.style.opacity = '0';
                card.style.transform = 'scale(0.9) translateY(10px)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1) translateY(0)';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });
        });
    });

    // ==========================================
    // 10. INTERACTIVE YOUTUBE VIDEO PLAYLIST
    // ==========================================
    const playlistItems = document.querySelectorAll('.playlist-item');
    const videoPlayer = document.getElementById('featured-video-player');

    playlistItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active classes
            playlistItems.forEach(pi => pi.classList.remove('active'));
            item.classList.add('active');

            const videoId = item.getAttribute('data-video-id');
            const playlistId = item.getAttribute('data-playlist-id');
            
            if (videoPlayer) {
                // If playlist, embed as playlist
                if (videoId === 'playlist' && playlistId) {
                    videoPlayer.src = `https://www.youtube.com/embed/videoseries?list=${playlistId}`;
                } else {
                    videoPlayer.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
                }
            }
        });
    });

    // ==========================================
    // 11. TESTIMONIALS SLIDER / CAROUSEL
    // ==========================================
    const track = document.getElementById('carousel-track');
    const slides = Array.from(track ? track.children : []);
    const nextBtn = document.getElementById('next-slide');
    const prevBtn = document.getElementById('prev-slide');
    const dotsNav = document.getElementById('carousel-dots');
    
    let currentSlideIndex = 0;
    let autoplayTimer;

    const updateSlidePosition = () => {
        if (!track) return;
        track.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
        
        // Update Dots
        const dots = Array.from(dotsNav ? dotsNav.children : []);
        dots.forEach((dot, index) => {
            if (index === currentSlideIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    };

    const nextSlide = () => {
        currentSlideIndex = (currentSlideIndex + 1) % slides.length;
        updateSlidePosition();
    };

    const prevSlide = () => {
        currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
        updateSlidePosition();
    };

    if (nextBtn && prevBtn && track) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoplay();
        });

        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoplay();
        });

        // Initialize dot elements dynamically if needed, or link static dots
        const dots = Array.from(dotsNav ? dotsNav.children : []);
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentSlideIndex = index;
                updateSlidePosition();
                resetAutoplay();
            });
        });

        // Autoplay Setup
        const startAutoplay = () => {
            autoplayTimer = setInterval(nextSlide, 6000);
        };

        const resetAutoplay = () => {
            clearInterval(autoplayTimer);
            startAutoplay();
        };

        // Pause autoplay on hover
        const container = document.querySelector('.carousel-container');
        if (container) {
            container.addEventListener('mouseenter', () => clearInterval(autoplayTimer));
            container.addEventListener('mouseleave', startAutoplay);
        }

        startAutoplay();
    }

    // ==========================================
    // 12. FAQ ACCORDION (ONE-OPEN-AT-A-TIME)
    // ==========================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        const content = item.querySelector('.faq-content');

        if (trigger && content) {
            trigger.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all other accordions
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-content').style.maxHeight = null;
                });

                if (!isActive) {
                    item.classList.add('active');
                    content.style.maxHeight = content.scrollHeight + 'px';
                }
            });
        }
    });

    // ==========================================
    // 13. MOCK CONTACT FORM VALIDATION & SUCCESS SUBMIT
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const contactNotification = document.getElementById('contact-notification');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameInput = document.getElementById('contact-name');
            const emailInput = document.getElementById('contact-email');
            const subjectInput = document.getElementById('contact-subject');
            const messageInput = document.getElementById('contact-message');
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            
            // Standard Front-end validation checks
            if (!nameInput.value.trim() || !emailInput.value.trim() || !subjectInput.value.trim() || !messageInput.value.trim()) {
                showNotification(contactNotification, 'Please fill in all the required fields.', 'error');
                return;
            }

            if (!validateEmail(emailInput.value.trim())) {
                showNotification(contactNotification, 'Please enter a valid email address.', 'error');
                return;
            }

            // Mock submission state transition
            submitBtn.disabled = true;
            const originalBtnContent = submitBtn.innerHTML;
            submitBtn.innerHTML = `<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
            
            setTimeout(() => {
                // Success representation
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;
                showNotification(contactNotification, `Thank you, ${nameInput.value.trim()}! Your message has been sent successfully. Abdur Rehman will get back to you soon.`, 'success');
                
                // Clear Form
                contactForm.reset();
            }, 1800);
        });
    }

    // ==========================================
    // 14. MOCK NEWSLETTER FORM VALIDATION & SUCCESS SUBMIT
    // ==========================================
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterNotification = document.getElementById('newsletter-notification');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const emailInput = document.getElementById('newsletter-email');
            const submitBtn = newsletterForm.querySelector('button[type="submit"]');

            if (!emailInput.value.trim()) {
                showNotification(newsletterNotification, 'Please enter an email address.', 'error');
                return;
            }

            if (!validateEmail(emailInput.value.trim())) {
                showNotification(newsletterNotification, 'Please enter a valid email address.', 'error');
                return;
            }

            // Mock subscription transition
            submitBtn.disabled = true;
            const originalBtnContent = submitBtn.innerHTML;
            submitBtn.innerHTML = `<span>Subscribing...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;
                showNotification(newsletterNotification, 'Successfully Subscribed! Welcome to the Tech Verse Rehman community.', 'success');
                newsletterForm.reset();
            }, 1500);
        });
    }

    // Helper functions for alerts and regex validation
    function validateEmail(email) {
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return re.test(email);
    }

    function showNotification(element, message, type) {
        if (!element) return;
        element.innerText = message;
        element.className = `form-notification ${type}`;
        element.style.display = 'block';
        
        // Auto fade out after 8 seconds
        setTimeout(() => {
            element.style.opacity = '0';
            setTimeout(() => {
                element.style.display = 'none';
                element.style.opacity = '1';
            }, 300);
        }, 8000);
    }

    // ==========================================
    // 14.5. CUSTOM SMOOTH GLOWING CURSOR FOLLOWER
    // ==========================================
    const customCursor = document.getElementById('custom-cursor');
    
    if (customCursor && window.innerWidth > 1024) {
        customCursor.style.display = 'block';
        
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            customCursor.style.opacity = '1';
        });
        
        document.addEventListener('mouseleave', () => {
            customCursor.style.opacity = '0';
        });

        // Smooth Lerp animation loop
        const animateCursor = () => {
            cursorX += (mouseX - cursorX) * 0.15;
            cursorY += (mouseY - cursorY) * 0.15;
            
            customCursor.style.left = cursorX + 'px';
            customCursor.style.top = cursorY + 'px';
            
            requestAnimationFrame(animateCursor);
        };
        animateCursor();

        // Scale cursor up on interactive elements hover
        const interactives = document.querySelectorAll('a, button, input, textarea, .playlist-item, .faq-trigger, .gallery-card, .social-icon-btn');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                customCursor.style.transform = 'translate(-50%, -50%) scale(1.4)';
            });
            el.addEventListener('mouseleave', () => {
                customCursor.style.transform = 'translate(-50%, -50%) scale(1)';
            });
        });
    }
});

// ==========================================
// 15. MODAL OPEN/CLOSE FUNCTIONS (GLOBAL SCOPE)
// ==========================================
window.openModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Disable page scrolling
    }
};

window.closeModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Enable page scrolling
    }
};

// Close modal by clicking outside content
window.addEventListener('click', (e) => {
    const modals = document.querySelectorAll('.modal-wrapper');
    modals.forEach(modal => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
});
