const V="stamp-v62",F=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-180.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(u=>fetch(new Request(u,{cache:"reload"})).then(r=>r.ok?c.put(u,r):0).catch(()=>0)))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
/* pages: network first (so updates arrive at once), cache only when offline. Other files: cache first. */
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||/supabase\.co$/.test(new URL(r.url).hostname))return;
 if(r.mode==="navigate"||/\.html$|\/$/.test(new URL(r.url).pathname)){e.respondWith(fetch(new Request(r,{cache:"no-cache"})).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(y=>y.put(r,c))}return x}).catch(()=>caches.match(r).then(h=>h||caches.match("./index.html"))));return}
 e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(y=>y.put(r,c))}return x}).catch(()=>caches.match("./index.html"))))});
