self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('AbspracheLog',{body:'Eine neue Aktivität liegt vor. Öffne die App, um sie anzusehen.',icon:'./icon.png',tag:'absprachelog-activity'})));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const url=self.registration.scope;const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true});const c=clients.find(c=>c.url.startsWith(url));if(c)return c.focus();return self.clients.openWindow(url)})())});
