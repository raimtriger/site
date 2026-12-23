"""Берёт названия песен из SETLIST и обновляет assets/songs.json. Тексты песен не сохраняет."""
import json, sys, urllib.request
API = 'https://api.duddl.ru/setlist-api/rep/mxzm3jd0jhxv2'
OUT = 'assets/songs.json'
try:
    d = json.load(urllib.request.urlopen(urllib.request.Request(API, headers={'User-Agent': 'raimtriger-site'}), timeout=30))
except Exception as e:
    print('::warning::SETLIST не ответил, список оставляю прежним:', e); sys.exit(0)
norm = lambda s: s.lower().replace('ё', 'е').strip()
seen, songs = set(), []
for s in d.get('songs', []):
    t, a = str(s.get('title') or '').strip()[:120], str(s.get('artist') or '').strip()[:120]
    k = norm(a) + '|' + norm(t)
    if t and k not in seen:
        seen.add(k); songs.append({'t': t, 'a': a})
print('::notice::в SETLIST песен:', len(songs))
if len(songs) < 50:
    print('::warning::слишком мало, похоже на сбой, список не трогаю'); sys.exit(0)
songs.sort(key=lambda s: (norm(s['a']), norm(s['t'])))
with open(OUT, 'w', encoding='utf-8') as f:
    json.dump(songs, f, ensure_ascii=False, indent=0)
