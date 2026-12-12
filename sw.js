const files=["./","index.html","https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js","https://cdnjs.cloudflare.com/ajax/libs/html5-qrcode/2.3.8/html5-qrcode.min.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open("att-v1").then(c=>c.addAll(files))));
self.addEventListener("fetch",e=>e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();if(e.request.method==="GET")caches.open("att-v1").then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request))));
