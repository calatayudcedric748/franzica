// Service worker : met l'application en cache pour qu'elle marche hors connexion.
// Changer VERSION à chaque mise à jour des fichiers pour forcer le rafraîchissement.
const VERSION = "fransizca-v5";
const FICHIERS = [
    "./", "./index.html", "./app.css", "./app.js", "./parcours.js", "./data.js", "./data-plus.js", "./donnees.js", "./dialogues.js", "./dialogues-plus.js", "./scenes-communes.js", "./paris.js", "./carte.js", "./balade3d.js", "./videos.js", "./avatars3d.js", "./lib/three.min.js", "./manifest.json",
    "./icones/icone-192.png", "./icones/icone-512.png", "./icones/apple-touch-icon.png"
];

self.addEventListener("install", e => {
    e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
    e.waitUntil(caches.keys()
        .then(cles => Promise.all(cles.filter(k => k.startsWith("fransizca-") && k !== VERSION).map(k => caches.delete(k))))
        .then(() => self.clients.claim()));
});

// Réseau d'abord (pour avoir la dernière version), cache si hors connexion.
self.addEventListener("fetch", e => {
    if (e.request.method !== "GET") return;
    e.respondWith(
        fetch(e.request).then(rep => {
            const copie = rep.clone();
            if (rep.ok) caches.open(VERSION).then(c => c.put(e.request, copie));
            return rep;
        }).catch(() => caches.match(e.request, { ignoreSearch: true }))
    );
});
