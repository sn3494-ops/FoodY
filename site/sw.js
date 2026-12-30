// Abre o site sem internet. fazer.py preenche a versão e os ficheiros.
const C='ementa-VERSAO_',F=[/*FICHEIROS*/];
const base=new URL('./',self.location).pathname;
// Guarda tudo ou nada, para nunca misturar versões
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(L=>Promise.all(L.filter(k=>k.startsWith('ementa-')&&k!=C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Só trata dos ficheiros da app. A conta e tudo o que é de outros sites passa direto.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=self.location.origin||!u.pathname.startsWith(base))return;let p=u.pathname.slice(base.length);if(p==''||p=='index.html')p='./';if(F.includes(p))e.respondWith(caches.open(C).then(c=>c.match(p)).then(r=>r||fetch(e.request)))});
