// Retired service worker: an earlier build installed one that cached old game files.
// This version clears those caches, removes itself and reloads open tabs.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
	event.waitUntil((async () => {
		for (const key of await caches.keys()) {
			await caches.delete(key);
		}
		await self.registration.unregister();
		for (const client of await self.clients.matchAll({ type: 'window' })) {
			client.navigate(client.url);
		}
	})());
});
