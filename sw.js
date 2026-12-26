const C='my-finance-v1',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('my-finance-')&&n!=C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// show the saved copy at once, refresh it in the background
self.addEventListener('fetch',e=>{
 const q=e.request;if(q.method!='GET'||new URL(q.url).origin!=location.origin)return;
 const net=fetch(q).then(async r=>{if(r.ok)await(await caches.open(C)).put(q,r.clone());return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.open(C).then(c=>c.match(q,{ignoreSearch:true})).then(hit=>hit||net.then(r=>r.clone())));
});
