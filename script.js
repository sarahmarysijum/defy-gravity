document.addEventListener('DOMContentLoaded', () => {
    
    // --- STARFIELD GENERATON ---
    const generateStars = (containerId, count, sizeMax, durationMax) => {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        for (let i = 0; i < count; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            
            // Random position
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            
            // Random size 
            const size = Math.random() * sizeMax + 0.5;
            
            // Random animation duration
            const duration = Math.random() * durationMax + 2;
            
            // Apply styles
            star.style.left = `${x}vw`;
            star.style.top = `${y}vh`;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.setProperty('--duration', `${duration}s`);
            
            container.appendChild(star);
        }
    };
    
    // Generate different layers of stars for parallax depth
    generateStars('stars', 100, 1.5, 4);   // Far layer
    generateStars('stars2', 50, 2.5, 3);   // Mid layer
    generateStars('stars3', 25, 4.0, 2);   // Near layer
    
    
    // --- PARALLAX MOUSE MOVEMENT ---
    const parallaxElements = document.querySelectorAll('.parallax-el');
    const heroSection = document.querySelector('.hero');
    
    if (heroSection && parallaxElements.length > 0) {
        heroSection.addEventListener('mousemove', (e) => {
            const x = e.clientX / window.innerWidth - 0.5;
            const y = e.clientY / window.innerHeight - 0.5;
            
            parallaxElements.forEach(el => {
                const speed = parseFloat(el.getAttribute('data-speed')) || 0;
                // Move element based on mouse position and speed factor
                const xOffset = x * 1000 * speed;
                const yOffset = y * 1000 * speed;
                
                // Keep base drift animation by using transform translation rather than overwriting keyframes
                // but doing it performantly
                el.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
            });
        });
        
        // Reset position on mouse leave
        heroSection.addEventListener('mouseleave', () => {
            parallaxElements.forEach(el => {
                el.style.transform = `translate(0px, 0px)`;
                el.style.transition = `transform 0.5s ease`;
            });
            
            // Remove transition after reset so mousemove is snappy again
            setTimeout(() => {
                parallaxElements.forEach(el => {
                    el.style.transition = `none`;
                });
            }, 500);
        });
    }
    
    
    // --- SCROLL REVEAL (INTERSECTION OBSERVER) ---
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, revealOptions);
    
    fadeElements.forEach(el => {
        revealOnScroll.observe(el);
    });
    
    
    // --- SMOOTH SCROLL FOR NAV LINKS ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Offset for fixed header
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
    
    
    // --- FORM HANDLING ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('.submit-btn span');
            const originalText = btn.innerText;
            
            btn.innerText = 'Transmitting...';
            
            // Simulate network request
            setTimeout(() => {
                btn.innerText = 'Signal Received';
                btn.parentElement.style.background = 'rgba(0, 243, 255, 0.2)';
                contactForm.reset();
                
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.parentElement.style.background = 'transparent';
                }, 3000);
            }, 1500);
        });
    }
    
    
    // --- DYNAMIC NAV BLUR OPACITY ON SCROLL ---
    const nav = document.querySelector('.glass-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(5, 5, 10, 0.85)';
            nav.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
        } else {
            nav.style.background = 'rgba(5, 5, 10, 0.6)';
            nav.style.boxShadow = 'none';
        }
    });
});
