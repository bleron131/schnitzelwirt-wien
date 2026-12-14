// Demo-Entwurf von Bleron Mustafa, nicht die offizielle Website
'use strict';
document.documentElement.classList.add('js');

// Handy-Menü
const header = document.querySelector('.site');
const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
if (header && menu && nav) {
  menu.hidden = false;
  const setMenu = open => {
    nav.classList.toggle('on', open);
    header.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Schließen' : 'Menü';
  };
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('on')));
  nav.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('on')) { setMenu(false); menu.focus(); }
  });
  matchMedia('(min-width: 1024px)').addEventListener('change', () => setMenu(false));
}

// Kopfzeile auf der Startseite wird beim Scrollen hell und gut lesbar
const hero = document.querySelector('.hero');
if (header && hero && 'IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    header.classList.toggle('solid', !entry.isIntersecting);
  }, { rootMargin: '-90px 0px 0px 0px' }).observe(hero);
} else if (header && hero) {
  header.classList.add('solid');
}

// Dezente Einblendung beim Scrollen. Ohne JavaScript bleibt alles sichtbar.
const blocks = document.querySelectorAll('main section:not(.hero), .more, .wphotos > *, .album-row > *');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); observer.unobserve(entry.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  blocks.forEach(block => {
    if (block.getBoundingClientRect().top < innerHeight) return;
    block.classList.add('reveal');
    observer.observe(block);
  });
}

// Küchenzeit nach Wiener Ortszeit, inklusive gesetzlicher Feiertage in Österreich
const clock = document.querySelector('.clock');
if (clock) {
  const zone = 'Europe/Vienna';
  const display = new Intl.DateTimeFormat('de-AT', {
    timeZone: zone, weekday: 'long', day: 'numeric', month: 'long',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });
  const local = new Intl.DateTimeFormat('de-AT', {
    timeZone: zone, year: 'numeric', month: 'numeric', day: 'numeric',
    hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
  });
  // Ostersonntag nach Meeus/Jones/Butcher
  const easter = year => {
    const a = year % 19, b = Math.floor(year / 100), c = year % 100;
    const f = Math.floor((b + 8) / 25);
    const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - f + 1) / 3) + 15) % 30;
    const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - c % 4) % 7;
    const n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
    return Date.UTC(year, Math.floor(n / 31) - 1, n % 31 + 1);
  };
  const refresh = () => {
    const now = new Date();
    const p = Object.fromEntries(local.formatToParts(now).map(part => [part.type, Number(part.value)]));
    const date = Date.UTC(p.year, p.month - 1, p.day);
    const weekday = new Date(date).getUTCDay();
    const minutes = p.hour * 60 + p.minute;
    const holiday = [101, 106, 501, 815, 1026, 1101, 1208, 1225, 1226].includes(100 * p.month + p.day)
      || [1, 39, 50, 60].includes((date - easter(p.year)) / 86400000);
    const serving = weekday >= 2 && weekday <= 6 && minutes >= 645 && minutes < 1290;
    clock.querySelector('span').textContent = 'Wien · ' + display.format(now) + ' Uhr';
    clock.querySelector('strong').textContent = holiday ? 'Heute Feiertag · geschlossen'
      : serving ? 'Die Küche hat laut Plan geöffnet, bis 21:30 Uhr.' : 'Laut Plan ist die Küche gerade geschlossen.';
    clock.hidden = false;
  };
  refresh();
  setInterval(refresh, 30000);
  document.addEventListener('visibilitychange', refresh);
}

// Bildbetrachter mit Vor- und Zurückblättern
const viewer = document.querySelector('dialog.viewer');
if (viewer && typeof viewer.showModal === 'function') {
  const image = viewer.querySelector('img');
  const label = viewer.querySelector('p');
  const previous = viewer.querySelector('.prev');
  const next = viewer.querySelector('.next');
  let list = [], position = 0;
  const show = step => {
    position = (position + step + list.length) % list.length;
    const source = list[position].querySelector('img');
    image.src = source.currentSrc || source.src;
    image.alt = source.alt;
    label.textContent = (position + 1) + ' / ' + list.length + ' · ' + source.alt;
    previous.disabled = next.disabled = list.length < 2;
  };
  document.querySelectorAll('[data-zoom]').forEach(button => {
    button.addEventListener('click', () => {
      list = Array.from(document.querySelectorAll('[data-zoom]'))
        .filter(item => item.dataset.zoom === button.dataset.zoom && item.getClientRects().length);
      position = list.indexOf(button);
      show(0);
      viewer.showModal();
    });
  });
  viewer.querySelector('.close').addEventListener('click', () => viewer.close());
  previous.addEventListener('click', () => show(-1));
  next.addEventListener('click', () => show(1));
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') show(1);
    if (event.key === 'ArrowLeft') show(-1);
  });
  let startX = null;
  image.addEventListener('touchstart', event => {
    startX = event.touches.length === 1 ? event.touches[0].clientX : null;
  }, { passive: true });
  image.addEventListener('touchend', event => {
    if (startX === null) return;
    const distance = event.changedTouches[0].clientX - startX;
    if (Math.abs(distance) > 55) show(distance > 0 ? -1 : 1);
    startX = null;
  });
}
