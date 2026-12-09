const C='bg-v1';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  if(/\.(jpg|jpeg|png|webp|svg)$/i.test(u.pathname)){
    e.respondWith(caches.open(C).then(async c=>{
      const hit=await c.match(r); if(hit)return hit;
      const res=await fetch(r); if(res.ok)c.put(r,res.clone()); return res;
    }));
    return;
  }
  e.respondWith(fetch(r).catch(()=>caches.match(r)));
});
