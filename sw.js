const key='wordtrek-1.0';self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./app.js','./lessons.js','./hero.png','./icon.png','./icon180.png','./icon192.png','./app.webmanifest'])));self.onfetch=e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true})))}

