const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');

menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '×' : '☰';
});

document.querySelectorAll('.nav a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  });
});

const ua = navigator.userAgent.toLowerCase();
const isAndroid = ua.includes('android');
const isIOS = /iphone|ipad|ipod/.test(ua);

if (isAndroid) {
  document.querySelectorAll('.android-cta').forEach((el) => el.classList.add('recommended'));
} else if (isIOS) {
  document.querySelectorAll('.ios-cta').forEach((el) => el.classList.add('recommended'));
}

// PowerPointマスターガイド スライダー
const guideSlider = document.querySelector('[data-guide-slider]');
if (guideSlider) {
  const track = guideSlider.querySelector('.guide-track');
  const slides = Array.from(guideSlider.querySelectorAll('.guide-slide'));
  const dots = Array.from(guideSlider.querySelectorAll('[data-guide-dot]'));
  const currentEl = guideSlider.querySelector('[data-guide-current]');
  const totalEl = guideSlider.querySelector('[data-guide-total]');
  const openLink = guideSlider.querySelector('[data-guide-open]');
  let current = 0;
  let startX = 0;
  let moving = false;

  if (totalEl) totalEl.textContent = String(slides.length);

  const showSlide = (index) => {
    if (!slides.length) return;
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    if (currentEl) currentEl.textContent = String(current + 1);
    dots.forEach((dot, i) => dot.classList.toggle('active', i === current));
    const img = slides[current].querySelector('img');
    if (openLink && img) openLink.href = img.getAttribute('src');
  };

  guideSlider.querySelectorAll('.guide-prev, .guide-prev-text').forEach((btn) => {
    btn.addEventListener('click', () => showSlide(current - 1));
  });
  guideSlider.querySelectorAll('.guide-next, .guide-next-text').forEach((btn) => {
    btn.addEventListener('click', () => showSlide(current + 1));
  });
  dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));

  track.addEventListener('pointerdown', (event) => {
    moving = true;
    startX = event.clientX;
  });
  track.addEventListener('pointerup', (event) => {
    if (!moving) return;
    const diff = event.clientX - startX;
    if (Math.abs(diff) > 45) showSlide(current + (diff < 0 ? 1 : -1));
    moving = false;
  });
  track.addEventListener('pointercancel', () => { moving = false; });

  showSlide(0);
}
