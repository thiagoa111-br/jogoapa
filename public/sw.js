const CACHE_NAME = 'iuna-app-v1';
const BASE_URL = new URL('./', self.location.href);
const PHOTO_FILES = [
  'aroeira-vermelha.webp', 'baleia-franca-austral.webp', 'boto-da-tainha.webp',
  'butia-catarinensis.webp', 'cambui.webp', 'guabirobeira.webp',
  'leao-marinho-do-sul.webp', 'lobo-marinho-do-sul.webp', 'pinguim-de-magalhaes.webp',
  'pitangueira.webp', 'salsa-da-praia.webp', 'tartaruga-verde.webp', 'toninha.webp',
  'tropidurus-imbituba.webp', 'tuco-tuco-das-dunas.webp',
  'serra-anta.jpg', 'serra-araucaria.jpg', 'serra-bugio-ruivo.jpg', 'serra-canela-preta.jpeg',
  'serra-capivara.jpg', 'serra-gralha-azul.jpg', 'serra-jacatirao.jpg', 'serra-licurana.jpg',
  'serra-lontra.jpg', 'serra-macuco.jpg', 'serra-marcela.jpg', 'serra-orquidea-sapatinho.jpg',
  'serra-palmito-jucara.jpg', 'serra-quati.jpg', 'serra-tamandua-mirim.jpg', 'serra-xaxim.jpg'
];

async function appFiles() {
  const home = new Request(BASE_URL.href);
  const response = await fetch(home);
  if (!response.ok) throw new Error(`App shell returned ${response.status}`);
  const html = await response.clone().text();
  const builtFiles = [...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)]
    .map((match) => new URL(match[1], BASE_URL).href);
  const fieldAssets = [
    'manifest.webmanifest', 'icons/iuna-192.png', 'icons/iuna-512.png',
    'assets/fonts/nunito-sans-latin.woff2', 'assets/fonts/nunito-sans-latin-ext.woff2',
    ...PHOTO_FILES.map((file) => `assets/wildlife/${file}`)
  ].map((file) => new URL(file, BASE_URL).href);
  return { home, response, files: [...new Set([home.url, ...builtFiles, ...fieldAssets])] };
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const { home, response, files } = await appFiles();
    const cache = await caches.open(CACHE_NAME);
    await cache.put(home, response);
    await cache.addAll(files.filter((file) => file !== home.url));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames.filter((name) => name.startsWith('iuna-app-') && name !== CACHE_NAME).map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    if (request.mode === 'navigate') {
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put(request, response.clone());
        return response;
      } catch {
        return (await cache.match(request)) || (await cache.match(new Request(BASE_URL.href))) || Response.error();
      }
    }
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    } catch (error) {
      throw error;
    }
  })());
});
