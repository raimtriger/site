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
  else if (h.startsWith('mailto:')) goal('email');
  else if (d.includes('showreel')) goal('showreel');
  else if (/music\.yandex|vk\.ru\/artist|music\.apple|open\.spotify/.test(h)) goal('music');
});

// Письмо с готовой темой и текстом
const mail = (subject, text) => 'mailto:raimtriger@yandex.ru?subject=' + encodeURIComponent(subject.replace(/^(Здравствуйте, Раим|Hello Raim)! /, '')) + '&body=' + text.replace(/%0A/g, '%0D%0A');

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
    ask.querySelector('[data-to=ml]').href = mail(T.hi + (day ? ': ' + day : ''), text);
  };
  f.oninput = fill; fill();
  f.onsubmit = e => e.preventDefault();
  document.querySelectorAll('.ask').forEach(b => b.addEventListener('click', e => { e.preventDefault(); ask.showModal(); }));
  ask.querySelector('.x').onclick = () => ask.close();
  ask.addEventListener('click', e => { if (e.target === ask) ask.close(); });
}

// Репертуар: поиск, выбор песен и сообщение со списком
const all = document.getElementById('songs-all');
if (all) {
  const bar = document.getElementById('pick'), q = document.getElementById('sq'), wish = document.querySelector('#wish textarea'), id = s => s.a + '|' + s.t, nm = s => s.toLowerCase().replace(/ё/g, 'е');
  let list = [], sel = new Set();
  try { sel = new Set(JSON.parse(localStorage.getItem('songs') || '[]')); } catch (e) {}
  try { wish.value = localStorage.getItem('wish') || ''; } catch (e) {}
  const read = () => [...all.querySelectorAll('li')].map(li => ({ a: li.querySelector('small').textContent, t: li.querySelector('span').firstChild.data }));
  const count = () => {
    const on = list.filter(s => sel.has(id(s))), more = wish.value.split('\n').map(s => s.trim()).filter(Boolean);
    bar.hidden = !on.length && !more.length;
    bar.querySelector('i').hidden = !more.length;
    bar.querySelector('.clr').style.visibility = on.length ? '' : 'hidden';
    bar.querySelector('b').textContent = on.length;
    const text = encodeURIComponent([
      (en ? 'Hello Raim!' : 'Здравствуйте, Раим!') + (on.length ? (en ? ' We would like to sing:' : ' Хотим спеть:') : ''), ...on.map((s, i) => (i + 1) + '. ' + s.t + (on.length > 30 ? '' : ', ' + s.a)),
      ...(more.length ? ['', en ? 'We would also like:' : 'А также мы хотели бы:', ...more.map(s => '• ' + s)] : [])].join('\n'));
    bar.querySelector('[data-to=tg]').href = 'https://t.me/raimtriger?text=' + text;
    bar.querySelector('[data-to=wa]').href = 'https://wa.me/79999661089?text=' + text;
    bar.querySelector('[data-to=ml]').href = mail(en ? 'Songs from raimtriger.com' : 'Песни с сайта raimtriger.com', text);
    try { localStorage.setItem('songs', JSON.stringify([...sel])); localStorage.setItem('wish', wish.value); } catch (e) {}
  };
  const filter = () => {
    const v = nm(q.value.trim()), lg = document.querySelector('[name=lang]:checked').value; let n = 0;
    all.querySelectorAll('[data-g]').forEach(g => {
      let m = 0;
      g.querySelectorAll('li').forEach(li => { const t = li.querySelector('span').firstChild.data, l = /[a-z]/i.test(t) && !/[а-яё]/i.test(t) ? 'en' : 'ru', ok = (!v || nm(li.textContent).includes(v)) && (!lg || lg === l); li.hidden = !ok; m += ok; });
      g.hidden = !m; n += m;
    });
    all.querySelector('.none').hidden = !!n;
  };
  const draw = l => {
    list = l;
    for (const g of ['cov', 'own']) {
      all.querySelector('[data-g=' + g + '] ul').replaceChildren(...l.filter(s => (s.a === 'RAIM TRIGER') === (g === 'own')).map(s => {
        const li = document.createElement('li'), lb = document.createElement('label'), c = document.createElement('input'), sp = document.createElement('span'), sm = document.createElement('small');
        c.type = 'checkbox'; c.checked = sel.has(id(s)); c.onchange = () => { c.checked ? sel.add(id(s)) : sel.delete(id(s)); count(); };
        sm.textContent = s.a; sp.append(s.t, sm); lb.append(c, sp); li.append(lb); return li;
      }));
    }
    count(); filter();
  };
  wish.oninput = () => count();
  draw(read());
  q.oninput = filter;
  document.getElementById('lang').onchange = filter;
  bar.querySelector('.clr').onclick = () => { sel.clear(); draw(list); };
  fetch('/assets/songs.json', { cache: 'no-cache' }).then(r => r.json()).then(l => { if (l.length > 50 && JSON.stringify(l) !== JSON.stringify(list.map(s => ({ t: s.t, a: s.a })))) draw(l); }).catch(() => {});
}

// Видео с выступлений каждый раз в новом порядке, шоурил всегда первый
document.querySelectorAll('[data-mix]').forEach(m => {
  const v = [...m.children].slice(1);
  for (let i = v.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [v[i], v[j]] = [v[j], v[i]]; }
  m.append(...v);
});
