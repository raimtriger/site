// Плеер: один трек за раз, файл грузится только по нажатию
let now = null;
const en = document.documentElement.lang === 'en', PLAY = en ? 'Play: ' : 'Включить: ', PAUSE = en ? 'Pause: ' : 'Пауза: ';
const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');

document.querySelectorAll('.tr').forEach(row => {
  const btn = row.querySelector('.pl'), out = row.querySelector('time'), bar = row.querySelector('input');
  const audio = new Audio();
  const name = btn.getAttribute('aria-label').replace(PLAY, '');
  audio.preload = 'none';
  audio.src = row.dataset.src;
  btn.onclick = () => {
    if (!audio.paused) return audio.pause();
    if (now && now !== audio) now.pause();
    now = audio;
    row.classList.add('used');
    audio.play().catch(() => row.classList.remove('on'));
  };
  audio.onplay = () => { row.classList.add('on'); btn.setAttribute('aria-label', PAUSE + name); };
  audio.onpause = () => { row.classList.remove('on'); btn.setAttribute('aria-label', PLAY + name); };
  audio.ontimeupdate = () => {
    if (!audio.duration) return;
    const p = audio.currentTime / audio.duration * 100;
    bar.value = p;
    bar.style.setProperty('--p', p + '%');
    out.textContent = mmss(audio.duration - audio.currentTime);
  };
  bar.oninput = () => { if (audio.duration) audio.currentTime = bar.value / 100 * audio.duration; };
});

// Видео открывается поверх страницы
const box = document.getElementById('box');
if (box) {
  const v = box.querySelector('video');
  document.querySelectorAll('.vid, .show').forEach(b => b.onclick = () => {
    if (now) now.pause();
    v.src = b.dataset.src;
    box.showModal();
    v.play().catch(() => {});
  });
  box.onclick = e => { if (e.target !== v) box.close(); };
  box.onclose = () => { v.pause(); v.removeAttribute('src'); v.load(); };
}

// Ролик на первом экране играет, только пока он виден
const reel = document.querySelector('.reel video');
if (reel) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { reel.removeAttribute('autoplay'); reel.pause(); }
  else new IntersectionObserver(([e]) => e.isIntersecting ? reel.play().catch(() => {}) : reel.pause()).observe(reel);
}

// Цели Яндекс Метрики
const goal = n => { if (window.ym) ym(115323653, 'reachGoal', n); };
document.addEventListener('click', e => {
  const x = e.target.closest('a, button');
  if (!x) return;
  const h = x.getAttribute('href') || '', d = x.dataset.src || '';
  if (h === '#contact' && x.classList.contains('btn')) goal('date');
  else if (/^https:\/\/t\.me\/raimtriger(\?|$)/.test(h)) goal('telegram');
  else if (h.startsWith('https://wa.me/')) goal('whatsapp');
  else if (d.includes('showreel')) goal('showreel');
  else if (/music\.yandex|vk\.ru\/artist|music\.apple|open\.spotify/.test(h)) goal('music');
});

// Заявка: собираем готовое сообщение и открываем чат. Данные никуда не сохраняются
const ask = document.getElementById('ask');
if (ask && ask.showModal) {
  const f = ask.querySelector('form'), T = en
    ? { hi: 'Hello Raim! I would like to check a date', why: 'Occasion', how: 'Format', num: 'Guests', place: 'Venue' }
    : { hi: 'Здравствуйте, Раим! Хочу проверить дату', why: 'Повод', how: 'Формат', num: 'Гостей', place: 'Площадка' };
  const now0 = new Date(); f.date.min = new Date(now0 - now0.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const fill = () => {
    const v = n => (new FormData(f).get(n) || '').trim(), d = v('date');
    const day = d && new Date(d + 'T12:00').toLocaleDateString(en ? 'en-GB' : 'ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
    const text = encodeURIComponent([T.hi + (day ? ': ' + day : ''), ...['why', 'how', 'num', 'place'].filter(v).map(n => T[n] + ': ' + v(n))].join('\n'));
    ask.querySelector('[data-to=tg]').href = 'https://t.me/raimtriger?text=' + text;
    ask.querySelector('[data-to=wa]').href = 'https://wa.me/79999661089?text=' + text;
  };
  f.oninput = fill; fill();
  f.onsubmit = e => e.preventDefault();
  document.querySelectorAll('.ask').forEach(b => b.addEventListener('click', e => { e.preventDefault(); ask.showModal(); }));
  ask.querySelector('.x').onclick = () => ask.close();
  ask.addEventListener('click', e => { if (e.target === ask) ask.close(); });
}
