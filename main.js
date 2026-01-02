/**
 * Jigs Premier Janitors - Premium Interactions
 * Handles: Scroll Reveal, Header Effects, Smooth Navigation
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // 3. Mobile Menu Logic
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav-links');
    
    if (toggle) {
        toggle.addEventListener('click', () => {
            nav.classList.toggle('mobile-active');
            toggle.classList.toggle('is-active');
            document.body.style.overflow = nav.classList.contains('mobile-active') ? 'hidden' : '';
        });

        // Close menu when clicking a link
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('mobile-active');
                toggle.classList.remove('is-active');
                document.body.style.overflow = '';
            });
        });
    }

    // 4. Premium Form Feedback
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;
            
            // Premium Loading State
            btn.innerHTML = '<span class="spinner"></span> Processing...';
            btn.style.opacity = '0.7';
            btn.disabled = true;

            // Simulate Network delay for "Advanced" feel
            await new Promise(resolve => setTimeout(resolve, 1800));

            // Modern Alert/Notification
            showToast('Estimate Request Received!', 'Building your custom proposal now.');
            
            contactForm.reset();
            btn.innerHTML = originalText;
            btn.style.opacity = '1';
            btn.disabled = false;
        });
    }

    // Toast Notification System
    function showToast(title, message) {
        const toast = document.createElement('div');
        toast.className = 'toast-notification';
        toast.innerHTML = `
            <div class="toast-content">
                <strong>${title}</strong>
                <p>${message}</p>
            </div>
        `;
        document.body.appendChild(toast);
        
        setTimeout(() => toast.classList.add('show'), 100);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 500);
        }, 4000);
    }
});

// Polyfill for CSS Scroll Snap / Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
