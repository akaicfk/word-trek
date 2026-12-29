const key='wordtrek-2.5.0',files=['./','./index.html','./app.js','./lessons.js','./hero.png','./icon.png','./icon180.png','./icon192.png','./app.webmanifest','./pronunciation-v21.bin']
self.addEventListener('install',e=>e.waitUntil((async()=>{let cache=await caches.open(key);await cache.addAll(files.map(x=>new Request(new URL(x,self.registration.scope),{cache:'reload'})));await self.skipWaiting()})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(let k of await caches.keys())if(/^wordtrek-[0-9.]+$/.test(k)&&k!==key)await caches.delete(k);await self.clients.claim()})()))
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return
 let u=new URL(r.url);u.search='';if(!files.some(x=>new URL(x,self.registration.scope).href===u.href))return
 e.respondWith((async()=>{let cache=await caches.open(key);if(u.pathname.endsWith(".bin")){let hit=await cache.match(u.href);if(hit)return hit}try{let res=await fetch(r,{cache:'no-cache'});if(res.ok){await cache.put(u.href,res.clone());return res}return await cache.match(u.href)||res}catch{return await cache.match(u.href)||Response.error()}})())
})
