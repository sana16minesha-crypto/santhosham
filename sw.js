const key='sathosham-shell-1',files=['/','/index.html','/beads.webp','/more.webp','/mala.webp','/quartz.webp','/gift.webp','/icon192.png','/icon512.png','/manifest.webmanifest']
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(x=>x.startsWith('sathosham-shell-')&&x!==key).map(x=>caches.delete(x)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||u.origin!==self.location.origin||!files.includes(u.pathname)||u.search)return
 e.respondWith((async()=>{const c=await caches.open(key);const old=await c.match(e.request);if(old&&u.pathname.endsWith('.webp'))return old;try{const r=await fetch(e.request);if(r.ok&&!r.redirected)await c.put(e.request,r.clone());return r}catch{return old||Response.error()}})())
})
