const CACHE='shift-ai-v095-1';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>(k.startsWith('shift-ai-v09-')||k.startsWith('shift-ai-v091-')||k.startsWith('shift-ai-v092-')||k.startsWith('shift-ai-v093-')||k.startsWith('shift-ai-v094-')||k.startsWith('shift-ai-v095-'))&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
if(e.request.mode==='navigate'){e.respondWith((async()=>{try{let res=await fetch(e.request,{cache:'no-cache'});if(res.ok){let c=await caches.open(CACHE);await c.put('./index.html',res.clone())}return res}catch{return (await caches.match('./index.html'))||Response.error()}})());return}
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
