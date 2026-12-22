// Keeps the whole app on the device so it opens without internet. Change the number when files change.
const V = "my-voice-1", FILES = ["./", "index.html", "app.css", "app.js", "data.js", "symbols.js", "manifest.webmanifest", "lexend-400.woff2", "lexend-600.woff2", "lexend-700.woff2", "icon-180.png", "icon-192.png", "icon-512.png"];
addEventListener("install", e => { skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(FILES))); });
addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("my-voice-") && x !== V).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener("fetch", e => { if (e.request.method === "GET") e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
