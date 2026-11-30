'use strict';

{
  const carousel = document.querySelector('[data-hero-carousel]');
  const frames = [...carousel.querySelectorAll('.hero-frame')];
  const controlLayer = carousel.querySelector('.hero-control-layer');
  const controls = carousel.querySelector('.hero-controls');
  const dots = [...controls.querySelectorAll('[data-hero-slide]')];
  const rotate = controls.querySelector('[data-rotate]');
  const announcement = carousel.querySelector('[data-hero-announcement]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const slideDuration = 7800;
  let active = 0;
  let rotating = !reducedMotion.matches;
  let isHovered = false;
  let inView = true;
  let timer;
  let touchStart;

  function showSlide(index) {
    const next = (index + frames.length) % frames.length;
    if (next === active) return;

    frames[active].classList.remove('is-current');
    frames[active].setAttribute('aria-hidden', 'true');
    frames[active].inert = true;
    dots[active].removeAttribute('aria-current');

    active = next;
    frames[active].classList.add('is-current');
    frames[active].removeAttribute('aria-hidden');
    frames[active].inert = false;
    dots[active].setAttribute('aria-current', 'true');
  }

  function scheduleRotation() {
    clearTimeout(timer);
    if (!rotating || isHovered || !inView || document.hidden) return;

    timer = setTimeout(() => {
      showSlide(active + 1);
      scheduleRotation();
    }, slideDuration);
  }

  function setRotation(enabled) {
    rotating = enabled;
    rotate.classList.toggle('is-paused', !enabled);
    rotate.setAttribute('aria-label', enabled
      ? 'Pausar presentación automática'
      : 'Reproducir presentación automática');
    scheduleRotation();
  }

  function selectSlide(index) {
    setRotation(false);
    showSlide(index);
    announcement.textContent = frames[active].getAttribute('aria-label');
  }

  controls.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;

    if (button === rotate) setRotation(!rotating);
    else if (button.hasAttribute('data-previous')) selectSlide(active - 1);
    else if (button.hasAttribute('data-next')) selectSlide(active + 1);
    else selectSlide(Number(button.dataset.heroSlide));
  });

  controls.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    selectSlide(active + (event.key === 'ArrowRight' ? 1 : -1));
    dots[active].focus();
  });

  carousel.addEventListener('focusin', event => {
    if (event.target.matches(':focus-visible') && !carousel.contains(event.relatedTarget)) setRotation(false);
  });

  carousel.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    isHovered = true;
    scheduleRotation();
  });
  carousel.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse') return;
    isHovered = false;
    scheduleRotation();
  });

  const slideArea = carousel.querySelector('.hero-frames');
  slideArea.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'touch' || !event.isPrimary || event.target.closest('a')) return;
    touchStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  slideArea.addEventListener('pointerup', event => {
    if (!touchStart || event.pointerId !== touchStart.id) return;
    const dx = event.clientX - touchStart.x;
    const dy = event.clientY - touchStart.y;
    touchStart = undefined;
    if (Math.abs(dx) >= 55 && Math.abs(dx) > 1.4 * Math.abs(dy)) {
      selectSlide(active + (dx < 0 ? 1 : -1));
    }
  });
  slideArea.addEventListener('pointercancel', () => { touchStart = undefined; });

  document.addEventListener('visibilitychange', scheduleRotation);
  reducedMotion.addEventListener('change', event => {
    if (event.matches) setRotation(false);
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      scheduleRotation();
    }, { threshold: .2 });
    observer.observe(carousel);
  }

  controlLayer.hidden = false;
  setRotation(rotating);
}
