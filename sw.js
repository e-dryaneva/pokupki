const root=self.registration.scope, name='pokupki-seven-v2'
self.addEventListener('install', e=>e.waitUntil(caches.open(name).then(c=>c.add(new Request(root,{cache:'reload'}))).then(()=>self.skipWaiting())))
self.addEventListener('activate', e=>e.waitUntil((async()=>{
 await caches.delete('pokupki-seven-v1')
 await self.clients.claim()
})()))
self.addEventListener('fetch', e=>{
 if(e.request.mode!=='navigate'||![root,root+'index.html'].includes(e.request.url.split('?')[0]))return
 e.respondWith((async()=>{
  const c=await caches.open(name)
  try {
   const res=await fetch(e.request,{cache:'no-cache'})
   if(res.ok){await c.put(root,res.clone()).catch(()=>{});return res}
   return (await c.match(root))||res
  }catch{ return (await c.match(root))||Response.error() }
 })())
})
