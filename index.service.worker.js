// Retired service worker: one deploy installed a caching worker. This version only
// clears its caches and removes itself; it never reloads or controls the page.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
	event.waitUntil((async () => {
		for (const key of await caches.keys()) {
			await caches.delete(key);
		}
		await self.registration.unregister();
	})());
});
