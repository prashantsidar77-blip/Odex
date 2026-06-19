const glow = document.querySelector('.cursor-glow');
const cards = document.querySelectorAll('.program-card, .testimonial-card');
const particleField = document.querySelector('.particle-field');
const particleCount = 72;

for (let index = 0; index < particleCount; index += 1) {
  const particle = document.createElement('span');
  particle.className = 'particle';
  particle.style.setProperty('--left', `${Math.random() * 100}%`);
  particle.style.setProperty('--top', `${80 + Math.random() * 35}%`);
  particle.style.setProperty('--size', `${2 + Math.random() * 5}px`);
  particle.style.setProperty('--duration', `${10 + Math.random() * 16}s`);
  particle.style.setProperty('--delay', `${Math.random() * -18}s`);
  particleField.appendChild(particle);
}

window.addEventListener('pointermove', (event) => {
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

cards.forEach((card) => {
  card.addEventListener('pointermove', (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 14;
    const rotateX = ((y / rect.height) - 0.5) * -14;
    card.style.transform = `translateY(-12px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener('pointerleave', () => {
    card.style.transform = '';
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

document.querySelector('.lead-form').addEventListener('submit', (event) => {
  event.preventDefault();
  event.currentTarget.querySelector('button').textContent = 'Premium callback requested!';
});
