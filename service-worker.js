const CACHE_NAME = 'postest-v5';
const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

// 새 버전이 깔리면 열려 있는 화면을 바로 새 버전으로 다시 열어 줌
// (안 하면 예전 화면이 한 번 더 떠서 '업데이트했는데 그대로'처럼 보임). 첫 설치 때는 안 함.
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const old = (await caches.keys()).filter((k) => k !== CACHE_NAME);
    await Promise.all(old.map((k) => caches.delete(k)));
    await self.clients.claim();
    if (old.length) {
      const wins = await self.clients.matchAll({ type: 'window' });
      wins.forEach((c) => c.navigate(c.url).catch(() => {}));
    }
  })());
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);

  // 데이터 서버(phone 서버 /pos-api)·다른 사이트 요청은 서비스 워커가 손대지 않음(캐시 X, 실시간 SSE 그대로)
  if (url.origin !== self.location.origin) return;

  // 정적 자산은 캐시 우선, 실패 시 네트워크
  e.respondWith(
    caches.match(e.request).then((cached) => {
      if (cached) return cached;
      return fetch(e.request).then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, clone));
        }
        return response;
      });
    }).catch(() => caches.match('./index.html'))
  );
});
