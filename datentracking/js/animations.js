// Intersection Observer for scroll reveal animations
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all elements with .reveal class
document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});

// Observe stagger containers
document.querySelectorAll('.stagger-children').forEach(el => {
  revealObserver.observe(el);
});

// Respect reduced motion preference
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
  document.querySelectorAll('.reveal, .stagger-children').forEach(el => {
    el.classList.add('visible');
  });
}
