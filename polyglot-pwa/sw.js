/* =========================================================================
 * sw.js — Service Worker: cache app shell để chạy ngoại tuyến.
 * Khi sửa mã nguồn, hãy tăng VERSION để người dùng nhận bản mới.
 * ========================================================================= */
const VERSION = 'polyglot-v1.4.0';
const TAILWIND = 'https://cdn.tailwindcss.com';
const CORE = [
  './',
  './index.html',
  './manifest.json',
  './css/app.css',
  './js/app.js',
  './js/ui.js',
  './js/exercises.js',
  './js/store.js',
  './js/data.js',
  './js/util.js',
  './js/speech.js',
  './js/gemini.js',
  './js/vocab-en-exam.js',
  './js/vocab-ru-exam.js',
  './js/wordform.js',
  './js/reading-exam.js',
  './js/exam.js',
  './exams/index.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await cache.addAll(CORE);
    // Tailwind CDN là tài nguyên khác nguồn: lưu dạng no-cors để dùng offline.
    try { await cache.add(new Request(TAILWIND, { mode: 'no-cors' })); } catch (e) { /* sẽ thử lại khi online */ }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Không bao giờ cache lời gọi API Gemini.
  if (url.hostname.endsWith('googleapis.com')) return;

  // Điều hướng trang: thử mạng trước, lỗi thì trả index.html từ cache.
  if (req.mode === 'navigate') {
    event.respondWith(fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(VERSION).then((c) => c.put('./index.html', copy));
      return res;
    }).catch(() => caches.match('./index.html')));
    return;
  }

  // Tài nguyên cùng nguồn: stale-while-revalidate.
  if (url.origin === self.location.origin) {
    event.respondWith((async () => {
      const cache = await caches.open(VERSION);
      const cached = await cache.match(req, { ignoreSearch: true });
      const network = fetch(req).then((res) => { if (res.ok) cache.put(req, res.clone()); return res; }).catch(() => null);
      return cached || (await network) || new Response('Offline', { status: 503 });
    })());
    return;
  }

  // Tailwind CDN (và tài nguyên ngoài khác): cache-first.
  if (url.href.startsWith(TAILWIND)) {
    event.respondWith((async () => {
      const cache = await caches.open(VERSION);
      const cached = await cache.match(TAILWIND);
      if (cached) return cached;
      const res = await fetch(new Request(TAILWIND, { mode: 'no-cors' }));
      cache.put(TAILWIND, res.clone());
      return res;
    })());
  }
});
