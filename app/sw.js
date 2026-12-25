// 앱 껍데기만 저장. 화면은 항상 새 것을 먼저 받고, 인터넷이 없을 때만 저장본을 씀
const C='qapp-3',F=['./','manifest.json','icon-192.png','lib/pptx-preview.umd.js','lib/pdf.min.js','lib/pdf.worker.min.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('qapp-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(u.pathname.includes('/lib/'))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
  else e.respondWith(fetch(u.href,{cache:'no-cache'}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
