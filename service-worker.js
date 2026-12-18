const CACHE_NAME = "planplus-v4";

const FICHIERS = [
    "./index.html",
    "./manifest.json",

    "./css/style.css",
    "./css/form.css",
    "./css/layout.css",
    "./css/navigation.css",
    "./css/typography.css",
    "./css/popup.css",
    "./css/historique.css",

    "./js/app.js",
    "./js/budget.js",
    "./js/cycle.js",
    "./js/depenses.js",
    "./js/sauvegarde.js",
    "./js/storage.js",
    "./js/ui.js",

    "./img/logo.png",

    "./pages/dashboard.html",
    "./pages/depense.html",
    "./pages/historique.html",
    "./pages/parametres.html",
    "./pages/cycle.html"
];

self.addEventListener("install", event => {

    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(FICHIERS))
            .then(() => self.skipWaiting())
    );

});

self.addEventListener("activate", event => {

    event.waitUntil(
        caches.keys().then(noms => {
            return Promise.all(
                noms
                    .filter(nom => nom.startsWith("planplus-") && nom !== CACHE_NAME)
                    .map(nom => caches.delete(nom))
            );
        }).then(() => self.clients.claim())
    );

});

self.addEventListener("fetch", event => {

    if (event.request.method !== "GET") return;

    const url = new URL(event.request.url);

    if (url.origin !== self.location.origin) return;

    event.respondWith(
        fetch(event.request)
            .then(reponse => {

                if (reponse && reponse.ok) {
                    const copie = reponse.clone();

                    caches.open(CACHE_NAME).then(cache => {
                        cache.put(event.request, copie);
                    });
                }

                return reponse;

            })
            .catch(() => {
                return caches.match(event.request);
            })
    );

});