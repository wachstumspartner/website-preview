// Sticky-Scroll Feature Section — sync left text blocks with right mockups
(function () {
  const blocks = Array.from(document.querySelectorAll('.feature-block'));
  const mockups = Array.from(document.querySelectorAll('.features-visual .feature-mockup'));
  if (!blocks.length || !mockups.length) return;

  function activate(index) {
    blocks.forEach((b) => b.classList.toggle('active', b.dataset.feature === index));
    mockups.forEach((m) => m.classList.toggle('active', m.dataset.feature === index));
  }

  // Activate the block whose center is closest to the viewport middle.
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activate(entry.target.dataset.feature);
        }
      });
    },
    {
      root: null,
      rootMargin: '-48% 0px -48% 0px',
      threshold: 0,
    }
  );

  blocks.forEach((b) => observer.observe(b));

  // Initial state
  activate(blocks[0].dataset.feature);
})();
