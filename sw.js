/* Offline-Speicher der App (nur App-Code, keine Daten). Netz zuerst (max. 3 s), sonst gespeicherte Version. */
const C='korrektur-1796582611';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','icon.png','manifest.json'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const netz=fetch(r).then(res=>{if(res.ok){const k=res.clone();caches.open(C).then(c=>c.put(r,k))}return res});
 const zeit=new Promise((_,nein)=>setTimeout(()=>nein(new Error('zu langsam')),3000));
 e.respondWith(Promise.race([netz,zeit]).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html')).then(m=>m||netz)))});
