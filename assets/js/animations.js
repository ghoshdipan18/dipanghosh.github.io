document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll('.metric-card, .project-card, .skill-card, .journey-step');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  animatedElements.forEach(el => observer.observe(el));
});