// 인터넷이 되면 최신 화면, 안 되면 저장해 둔 화면을 보여줌 (책 파일은 index.html이 따로 보관)
const C='dok-shell-v1',BASE=['./','index.html','config.js','pdf.min.mjs','pdf.worker.min.mjs','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('dok-shell-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.hostname.includes('google.com')||u.hostname.includes('googleusercontent.com'))return;
 e.respondWith(fetch(e.request,u.origin===location.origin?{cache:'no-cache'}:{}).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(async()=>{const c=await caches.open(C);return (await c.match(e.request,{ignoreSearch:u.origin===location.origin}))||(e.request.mode==='navigate'?c.match('index.html'):Response.error())}))});
