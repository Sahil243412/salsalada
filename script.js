document.addEventListener('DOMContentLoaded', () => {
    /* Mobile Navigation */
    const navMenu = document.getElementById('nav-menu'),
        navToggle = document.getElementById('nav-toggle'),
        navClose = document.getElementById('nav-close');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.add('show-menu');
        });
    }

    if (navClose) {
        navClose.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    }

    // Close menu when a link is clicked
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    });

    /* Header Background Change on Scroll */
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY >= 50) {
            header.classList.add('scroll-active');
        } else {
            header.classList.remove('scroll-active');
        }
    });

    /* Parallax Hero Effect */
    const heroBg = document.querySelector('.hero-parallax-bg');
    window.addEventListener('scroll', () => {
        let offset = window.pageYOffset;
        if (heroBg) {
            heroBg.style.transform = `translateY(${offset * 0.4}px)`;
        }
    });

    /* Scroll Reveal Animation */
    const revealElements = document.querySelectorAll('.section-title, .section-text, .about-grid, .gallery-item, .menu-category, .contact-grid');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => {
        el.classList.add('reveal');
        revealObserver.observe(el);
    });

    /* Add custom CSS for reveal effect if not in style.css */
    // Note: I already added .reveal and .reveal.active in style.css
    // But let's rename the active class in code to match what I usually use
    revealElements.forEach((el, index) => {
        el.style.transitionDelay = `${(index % 3) * 0.1}s`;
    });

    const revealUpdate = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active'); // Matching 'active' in CSS
            }
        });
    };

    const observer = new IntersectionObserver(revealUpdate, { threshold: 0.1 });
    revealElements.forEach(el => observer.observe(el));

    /* Form Handling */
    const reservationForm = document.querySelector('.reservation-form');
    if (reservationForm) {
        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = reservationForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;

            submitBtn.innerText = 'Reserving...';
            submitBtn.disabled = true;

            // Simulate API call
            setTimeout(() => {
                alert('Thank you for your reservation! We will contact you shortly to confirm.');
                reservationForm.reset();
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }
});
