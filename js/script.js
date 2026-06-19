// Navbar scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Typed effect
const phrases = ['Full Stack Developer','UI / UX Enthusiast','Problem Solver','Open Source Contributor'];
let pIdx = 0, cIdx = 0, deleting = false;
const typedEl = document.getElementById('typed');
function type() {
    const current = phrases[pIdx];
    if (!deleting) {
          typedEl.textContent = current.slice(0, ++cIdx);
          if (cIdx === current.length) { deleting = true; setTimeout(type, 1800); return; }
    } else {
          typedEl.textContent = current.slice(0, --cIdx);
          if (cIdx === 0) { deleting = false; pIdx = (pIdx + 1) % phrases.length; }
    }
    setTimeout(type, deleting ? 55 : 95);
}
type();

// Skill card reveal
const observer = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), Number(e.target.dataset.delay || 0));
          observer.unobserve(e.target);
    }
}), { threshold: 0.15 });
document.querySelectorAll('.skill-card').forEach(card => observer.observe(card));

// Active nav highlight
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
    navAnchors.forEach(a => { a.style.color = a.getAttribute('href') === '#' + current ? 'var(--accent)' : ''; });
}, { passive: true });

// Contact form
const form = document.getElementById('contact-form');
const note = document.getElementById('form-note');
form.addEventListener('submit', e => {
    e.preventDefault();
    note.textContent = 'Message sent  I\'ll get back to you soon!';
    form.reset();
    setTimeout(() => note.textContent = '', 4000);
});

// Scroll reveal
const revealObserver = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)'; }
}), { threshold: 0.1 });
document.querySelectorAll('.project-card, .contact-item, .about-grid').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
});
