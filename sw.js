// Сеть в приоритете (свежая версия), при отсутствии интернета берётся сохранённая копия
const C='meshpixel-v2',F=['index.html','manifest.webmanifest','icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const key=r.mode==='navigate'?'index.html':r;
  e.respondWith(fetch(r.mode==='navigate'?r.url:r,{cache:'no-cache'}).then(res=>{
    if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(key,cp))}return res;
  }).catch(()=>caches.match(key,{ignoreSearch:true}).then(x=>x||caches.match('index.html'))));
});
