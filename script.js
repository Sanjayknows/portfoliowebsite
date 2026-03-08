// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('#navMenu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Dark mode with system preference and toggle
const darkBtn = document.getElementById('darkModeBtn');
const theme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
document.documentElement.setAttribute('data-theme', theme);
updateIcon(theme);

darkBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const newTheme = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateIcon(newTheme);
});

function updateIcon(theme) {
    darkBtn.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Reveal on scroll (Intersection Observer)
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// Skill bars animation
const skillsContainer = document.querySelector('.skills-container');
if (skillsContainer) {
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bars = entry.target.querySelectorAll('.skill-progress-fill');
                bars.forEach(bar => {
                    const card = bar.closest('.skill-card');
                    const width = card.getAttribute('data-width') || '0';
                    bar.style.width = width + '%';
                });
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    skillObserver.observe(skillsContainer);

    // If already visible
    if (skillsContainer.getBoundingClientRect().top < window.innerHeight) {
        const bars = skillsContainer.querySelectorAll('.skill-progress-fill');
        bars.forEach(bar => {
            const card = bar.closest('.skill-card');
            const width = card.getAttribute('data-width') || '0';
            bar.style.width = width + '%';
        });
    }
}

// Contact form validation and popup
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!validateForm(contactForm)) return;

        const btn = contactForm.querySelector('button[type="submit"]');
        const originalText = btn.innerText;
        btn.disabled = true;
        btn.innerText = 'Sending...';

        try {
            // Simulate form submission (replace with actual fetch)
            await new Promise(resolve => setTimeout(resolve, 1200));
            showPopup('Thanks for reaching out! I will reply soon.', 'success');
            contactForm.reset();
            clearErrors(contactForm);
        } catch (error) {
            showPopup('Error sending message. Please try again.', 'error');
        } finally {
            btn.disabled = false;
            btn.innerText = originalText;
        }
    });

    function validateForm(form) {
        let valid = true;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        form.querySelectorAll('input[required], textarea[required]').forEach(input => {
            if (!input.value.trim()) {
                input.classList.add('error');
                valid = false;
            } else if (input.type === 'email' && !emailRegex.test(input.value.trim())) {
                input.classList.add('error');
                valid = false;
            } else {
                input.classList.remove('error');
            }
        });
        return valid;
    }

    function clearErrors(form) {
        form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
    }
}

// Popup message function
function showPopup(message, type = 'success') {
    const popup = document.createElement('div');
    popup.className = 'popup-message';
    popup.innerHTML = `
        <div class="popup-content">
            <span class="popup-icon ${type}">${type === 'success' ? '✓' : '✕'}</span>
            <span class="popup-text">${message}</span>
            <button class="popup-close">&times;</button>
        </div>
    `;
    document.body.appendChild(popup);

    setTimeout(() => popup.classList.add('show'), 10);

    popup.querySelector('.popup-close').addEventListener('click', () => {
        popup.classList.remove('show');
        setTimeout(() => popup.remove(), 300);
    });

    setTimeout(() => {
        if (popup.parentNode) {
            popup.classList.remove('show');
            setTimeout(() => popup.remove(), 300);
        }
    }, 4000);
}