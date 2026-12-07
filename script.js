const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* --- Matrix Rain Background --- */
const canvas = document.getElementById('matrix-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+';
    const content = characters.split('');
    const fontSize = 14;
    let drops = [];

    function initMatrix() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const columns = Math.ceil(canvas.width / fontSize);
        const nextDrops = [];

        for (let i = 0; i < columns; i++) {
            nextDrops[i] = drops[i] ?? Math.floor((Math.random() * canvas.height) / fontSize);
        }
        drops = nextDrops;
    }

    function drawMatrix() {
        ctx.fillStyle = 'rgba(7, 9, 11, 0.06)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#00ff9d';
        ctx.font = `${fontSize}px monospace`;

        for (let i = 0; i < drops.length; i++) {
            const text = content[Math.floor(Math.random() * content.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);

            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }

    initMatrix();
    if (prefersReducedMotion) {
        drawMatrix();
    } else {
        setInterval(drawMatrix, 35);
    }

    window.addEventListener('resize', initMatrix);
}

/* --- Hero Typing Effect --- */
const typingEl = document.getElementById('typing-text');
if (typingEl && !prefersReducedMotion) {
    const roles = [
        'Cyber Security Enthusiast',
        'MCA InfoSec & Management Services Student',
        'SOC Operations, IDS/SIEM & Network Security',
        'Ethical Hacking & Digital Forensics'
    ];
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    function typeLoop() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            charIndex--;
            typingEl.textContent = currentRole.slice(0, charIndex);
            if (charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                setTimeout(typeLoop, 350);
                return;
            }
            setTimeout(typeLoop, 35);
        } else {
            charIndex++;
            typingEl.textContent = currentRole.slice(0, charIndex);
            if (charIndex === currentRole.length) {
                isDeleting = true;
                setTimeout(typeLoop, 1900);
                return;
            }
            setTimeout(typeLoop, 65);
        }
    }

    setTimeout(typeLoop, 1800);
}

/* --- Mobile Navigation Toggle --- */
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        const icon = menuToggle.querySelector('i');
        if (icon) {
            icon.className = isOpen ? 'fas fa-times' : 'fas fa-bars';
        }
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.className = 'fas fa-bars';
            }
        });
    });
}

/* --- Scroll Reveal & Active Nav Highlight --- */
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
} else {
    revealEls.forEach((el) => el.classList.add('visible'));
}

const sections = document.querySelectorAll('main section[id]');
const navItems = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
    const scrollPos = window.scrollY + 130;
    let currentId = '';

    sections.forEach((section) => {
        if (scrollPos >= section.offsetTop) {
            currentId = section.id;
        }
    });

    navItems.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${currentId}`;
        link.classList.toggle('active', isActive);
    });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

/* --- Contact Form Handler --- */
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            formStatus.textContent = 'Please fill in your name, email, and message.';
            formStatus.classList.add('error');
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            formStatus.textContent = 'Please enter a valid email address.';
            formStatus.classList.add('error');
            return;
        }

        formStatus.classList.remove('error');
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
        formStatus.textContent = 'Opening your email client to send the message...';
        window.location.href = `mailto:231cy030@gmail.com?subject=${subject}&body=${body}`;
    });
}
