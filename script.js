// Mobile nav toggle
const toggle = document.getElementById('navToggle');
const menu = document.getElementById('navMenu');
toggle.addEventListener('click', () => menu.classList.toggle('open'));
menu.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') menu.classList.remove('open');
});

// YouTube click-to-play facade
// On a real http(s) origin the video plays inline. On file:// (local double-click)
// YouTube blocks embeds (error 153), so we open the video in a new tab instead.
document.querySelectorAll('.video-embed[data-yt]').forEach((el) => {
  el.addEventListener('click', () => {
    const id = el.dataset.yt;
    if (location.protocol === 'file:') {
      window.open('https://youtu.be/' + id, '_blank', 'noopener');
      return;
    }
    const iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
    iframe.title = el.getAttribute('aria-label') || 'YouTube video';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    el.innerHTML = '';
    el.appendChild(iframe);
  });
});

// Scroll reveal
const revealTargets = document.querySelectorAll('.section-head, .card, .feature, .tl-item, .flow-step, .class-item, .arch, .arch-db, .contact-card, .about-intro, .stack-card, .career-item, .project, .sub-head');
revealTargets.forEach((el) => el.classList.add('reveal'));

const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealTargets.forEach((el) => io.observe(el));
