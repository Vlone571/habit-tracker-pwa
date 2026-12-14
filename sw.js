const VERSION = "0e029414d3142d92";
const ASSETS = ["apple-touch-icon.png","assets/index-C9M6GvTy.js","assets/index-MtG1v6Bs.css","assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2","assets/manrope-greek-wght-normal-DYTlBpHj.woff2","assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2","icon-192.png","icon-512.png","icon-maskable.png","icon.svg","index.html","licenses.txt","manifest.webmanifest"];
const PREFIX = 'ritm-' + self.registration.scope + '-'
const CACHE = PREFIX + VERSION

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE)
    await cache.addAll(ASSETS.map(path => new Request(new URL(path, self.registration.scope), {cache:'reload'})))
    await self.skipWaiting()
  })())
})
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key)
    }
    await self.clients.claim()
  })())
})
self.addEventListener('fetch', event => {
  const req = event.request
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return
  event.respondWith((async () => {
    const cache = await caches.open(CACHE)
    const key = req.mode === 'navigate' ? 'index.html' : req
    // The static files are identical for module and non-CORS requests.
    return (await cache.match(key, {ignoreSearch:true,ignoreVary:true})) || fetch(req)
  })())
})
