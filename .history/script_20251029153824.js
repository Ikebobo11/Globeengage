// mobile menu toggle
let menuBtn = document.getElementById('menuBtn');
let mobileMenu = document.getElementById('mobileMenu');
menuBtn.addEventListener('click', function () {
  if (mobileMenu.hidden) {
    mobileMenu.hidden = false;
    menuBtn.textContent = '✕';
  } else {
    mobileMenu.hidden = true;
    menuBtn.textContent = '☰';
  }
});

// floating icon gentle animation
const floats = document.querySelectorAll('.floating-icons img');
function animateFloating() {
  floats.forEach((el, i) => {
    const rX = (Math.random() - 0.5) * 12;
    const rY = (Math.random() - 0.5) * 12;
    const t = 2000 + Math.random() * 3000;
    el.animate([
      { transform: `translate(0px,0px) rotate(0deg)` },
      { transform: `translate(${rX}px, ${rY}px) rotate(${(rX + rY) / 2}deg)` },
      { transform: `translate(0px,0px) rotate(0deg)` }
    ], { duration: t, iterations: Infinity, easing: 'ease-in-out' });
  });
}
animateFloating();

// subtle parallax on mouse move for hero visual
const hero = document.querySelector('.hero');
const bg = document.querySelector('.visual-bg img');
const man = document.querySelector('.visual-man img');

hero.addEventListener('mousemove', function (e) {
  const rect = hero.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  if (bg) bg.style.transform = `translate(${x * 8}px, ${y * 8}px) scale(1.06)`;
  if (man) man.style.transform = `translate(${x * 18}px, ${y * 12}px)`;
});

hero.addEventListener('mouseleave', function () {
  if (bg) bg.style.transform = `translate(0px,0px) scale(1.05)`;
  if (man) man.style.transform = `translate(0px,0px)`;
});

// lightweight reveal on scroll for service cards
const cards = document.querySelectorAll('.service-card');
const reveal = () => {
  const trigger = window.innerHeight * 0.85;
  cards.forEach(card => {
    const top = card.getBoundingClientRect().top;
    if (top < trigger) card.style.opacity = 1, card.style.transform = 'translateY(0)';
    else card.style.opacity = 0.6, card.style.transform = 'translateY(18px)';
  });
};
window.addEventListener('scroll', reveal);
window.addEventListener('resize', reveal);
reveal();
