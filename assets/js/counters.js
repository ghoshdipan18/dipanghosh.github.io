document.addEventListener('DOMContentLoaded', () => {
  const counters = document.querySelectorAll('.counter');
  
  const animateCounter = (counter) => {
    const target = +counter.getAttribute('data-target');
    let count = 0;
    const speed = Math.ceil(target / 30);

    const update = () => {
      count += speed;
      if (count < target) {
        counter.innerText = count;
        setTimeout(update, 40);
      } else {
        counter.innerText = target;
      }
    };
    update();
  };

  // IntersectionObserver to trigger animation when scrolled into view
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
});