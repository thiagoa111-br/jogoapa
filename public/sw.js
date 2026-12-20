const CACHE_NAME = 'iuna-app-v5';
const BASE_URL = new URL('./', self.location.href);
const PHOTO_FILES = [
  'aroeira-vermelha.webp', 'baleia-franca-austral.webp', 'boto-da-tainha.webp',
  'butia-catarinensis.webp', 'cambui.webp', 'guabirobeira.webp',
  'leao-marinho-do-sul.webp', 'lobo-marinho-do-sul.webp', 'pinguim-de-magalhaes.webp',
  'pitangueira.webp', 'salsa-da-praia.webp', 'tartaruga-verde.webp', 'toninha.webp',
  'tropidurus-imbituba.webp', 'tuco-tuco-das-dunas.webp',
  'serra-anta.webp', 'serra-araucaria.webp', 'serra-bugio-ruivo.webp', 'serra-canela-preta.webp',
  'serra-capivara.webp', 'serra-gralha-azul.webp', 'serra-jacatirao.webp', 'serra-licurana.webp',
  'serra-lontra.webp', 'serra-macuco.webp', 'serra-marcela.webp', 'serra-orquidea-sapatinho.webp',
  'serra-palmito-jucara.webp', 'serra-quati.webp', 'serra-tamandua-mirim.webp', 'serra-xaxim.webp'
];

async function appFiles() {
  const home = new Request(BASE_URL.href);
  const response = await fetch(home);
  if (!response.ok) throw new Error(`App shell returned ${response.status}`);
  const html = await response.clone().text();
  const game3d = new Request(new URL('3d.html', BASE_URL));
  const game3dResponse = await fetch(game3d);
  if (!game3dResponse.ok) throw new Error(`3D app shell returned ${game3dResponse.status}`);
  const game3dHtml = await game3dResponse.clone().text();
  const builtFiles = [html, game3dHtml].join('\n').matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g);
  const builtUrls = [...builtFiles].map((match) => new URL(match[1], BASE_URL).href);
  const fieldAssets = [
    'manifest.webmanifest', 'icons/iuna-192.png', 'icons/iuna-512.png',
    'assets/fonts/nunito-sans-latin.woff2', 'assets/fonts/nunito-sans-latin-ext.woff2',
    'maps/apa-baleia-franca-zoneamento.geojson',
    ...PHOTO_FILES.map((file) => `assets/wildlife/${file}`)
  ].map((file) => new URL(file, BASE_URL).href);
  return { home, response, game3d, game3dResponse, files: [...new Set([home.url, game3d.url, ...builtUrls, ...fieldAssets])] };
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const { home, response, game3d, game3dResponse, files } = await appFiles();
    const cache = await caches.open(CACHE_NAME);
    await cache.put(home, response);
    await cache.put(game3d, game3dResponse);
    await cache.addAll(files.filter((file) => file !== home.url && file !== game3d.url));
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
