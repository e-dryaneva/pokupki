const root=self.registration.scope, name='pokupki-seven-v1'
self.addEventListener('install', e=>e.waitUntil(caches.open(name).then(c=>c.add(root)).then(()=>self.skipWaiting())))
self.addEventListener('activate', e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', e=>{
 if(e.request.mode!=='navigate'||![root,root+'index.html'].includes(e.request.url.split('?')[0]))return
 e.respondWith(caches.open(name).then(async c=>{
  const cached=await c.match(root)
  return cached||fetch(e.request)
 }))
})
