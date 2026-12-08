const CACHE="sadulpur-panchang-v3";
const FILES=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>c.add(new Request(f,{cache:"reload"})).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const fromCache=r=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==="navigate"?caches.match("./index.html",{ignoreSearch:true}).then(y=>y||caches.match("./",{ignoreSearch:true})):undefined));
const timeout=(p,ms)=>Promise.race([p,new Promise((_,rj)=>setTimeout(()=>rj(new Error("timeout")),ms))]);
self.addEventListener("fetch",e=>{
 const r=e.request;if(r.method!=="GET")return;
 const u=new URL(r.url),same=u.origin===location.origin,font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(!same&&!font)return;
 e.respondWith(timeout(fetch(r),r.mode==="navigate"?4000:8000).then(res=>{
  if(res&&(res.ok||res.type==="opaque")){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c)).catch(()=>{})}
  return res}).catch(()=>fromCache(r).then(x=>x||Response.error())))
});
