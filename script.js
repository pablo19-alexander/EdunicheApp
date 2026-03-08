document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.replace('ph-list', 'ph-x');
        } else {
            icon.classList.replace('ph-x', 'ph-list');
        }
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileBtn.querySelector('i');
            icon.classList.replace('ph-x', 'ph-list');
        });
    });

    // 2. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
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

    // 3. Carousel Logic
    const track = document.getElementById('mainCarousel');
    const slides = Array.from(track.children);
    const nextButton = document.querySelector('.carousel-btn.next');
    const prevButton = document.querySelector('.carousel-btn.prev');
    const dotsNav = document.querySelector('.carousel-dots');
    const dots = Array.from(dotsNav.children);

    let currentIndex = 0;

    const updateCarousel = (index) => {
        // Move track
        track.style.transform = `translateX(-${index * 100}%)`;

        // Update dots
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');

        currentIndex = index;
    };

    nextButton.addEventListener('click', () => {
        let nexIndex = currentIndex + 1;
        if (nexIndex >= slides.length) nexIndex = 0;
        updateCarousel(nexIndex);
    });

    prevButton.addEventListener('click', () => {
        let prevIndex = currentIndex - 1;
        if (prevIndex < 0) prevIndex = slides.length - 1;
        updateCarousel(prevIndex);
    });

    dotsNav.addEventListener('click', e => {
        const targetDot = e.target.closest('.dot');
        if (!targetDot) return;

        const targetIndex = dots.findIndex(dot => dot === targetDot);
        updateCarousel(targetIndex);
    });

    // Auto Advance Carousel
    setInterval(() => {
        let nexIndex = currentIndex + 1;
        if (nexIndex >= slides.length) nexIndex = 0;
        updateCarousel(nexIndex);
    }, 5000);

    // 4. Video Placeholder Interaction
    const videoContainer = document.getElementById('videoContainer');
    const video = document.getElementById('promoVideo');
    const overlayUI = document.getElementById('videoOverlayUI');
    const playBtn = document.getElementById('playVideoBtn');

    if (playBtn && video && overlayUI && videoContainer) {
        // Play video when the button is clicked
        playBtn.addEventListener('click', (e) => {
            e.preventDefault();

            // Hide custom overlay and play video
            overlayUI.classList.add('is-hidden');
            video.controls = true; // Show native controls once it starts playing
            video.play();
        });

        // Restore overlay when video ends
        video.addEventListener('ended', () => {
            video.controls = false;
            overlayUI.classList.remove('is-hidden');
        });
    }

    // 5. Intersection Observer for Scroll Animations (Optional enhancement)
    const fadeElements = document.querySelectorAll('.pillar-card, .segment-card, .section-header');

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                fadeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(el => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        fadeObserver.observe(el);
    });
});
