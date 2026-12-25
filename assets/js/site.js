// Menu mobile et sous-menus
const burger = document.querySelector('.burger'), menu = document.getElementById('menu');
burger.addEventListener('click', () => burger.setAttribute('aria-expanded', menu.classList.toggle('ouvert')));
const fermer = (sauf) => document.querySelectorAll('.parent.ouvert').forEach(p => {
  if (p !== sauf) { p.classList.remove('ouvert'); p.querySelector('.deplier').setAttribute('aria-expanded', false); }
});
document.querySelectorAll('.deplier').forEach(b => b.addEventListener('click', () => {
  fermer(b.parentElement);
  b.setAttribute('aria-expanded', b.parentElement.classList.toggle('ouvert'));
}));
document.addEventListener('click', e => { if (!e.target.closest('.parent')) fermer(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') fermer(); });

// Agrandissement des photos
const photos = [...document.querySelectorAll('[data-photo]')];
if (photos.length) {
  const v = document.createElement('dialog');
  v.className = 'visionneuse';
  v.setAttribute('aria-label', 'Photo agrandie');
  v.innerHTML = '<button class="v-fermer" aria-label="Fermer">×</button><button class="v-avant" aria-label="Photo précédente">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="v-apres" aria-label="Photo suivante">›</button>';
  document.body.append(v);
  let i = 0, x0 = null;
  const voir = n => {
    i = (n + photos.length) % photos.length;
    const img = v.querySelector('img');
    img.src = photos[i].href;
    img.alt = photos[i].querySelector('img').alt;
    v.querySelector('figcaption').textContent = photos[i].parentElement.querySelector('figcaption')?.textContent || '';
  };
  photos.forEach((p, n) => p.addEventListener('click', e => { e.preventDefault(); voir(n); v.showModal(); }));
  v.querySelector('.v-fermer').onclick = () => v.close();
  v.querySelector('.v-avant').onclick = () => voir(i - 1);
  v.querySelector('.v-apres').onclick = () => voir(i + 1);
  v.querySelectorAll('.v-avant,.v-apres').forEach(b => b.hidden = photos.length < 2);
  v.addEventListener('click', e => { if (e.target === v || e.target.tagName === 'FIGURE') v.close(); });
  v.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') voir(i - 1); if (e.key === 'ArrowRight') voir(i + 1); });
  v.addEventListener('touchstart', e => x0 = e.changedTouches[0].clientX, { passive: true });
  v.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) voir(i + (d < 0 ? 1 : -1)); });
}
