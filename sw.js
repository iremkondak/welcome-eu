const CACHE_NAME = "welcome-eu-v6";

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./services.html",
    "./favorites.html",
    "./offline.html",
    "./admin.html",
    "./service-detail.html",
    "./style.css",
    "./script.js",
    "./admin.js",
    "./offline.js",
    "./translation.js",
    "./service-detail.js",
    "./contacts.js",
    "./services.json",
    "./service-info.json",
    "./manifest.json",
    "./images/icon-192.png",
    "./images/icon-512.png"
];

// DOSYALARI ÖNBELLEĞE KAYDETME

self.addEventListener("install", event => {

    event.waitUntil(

        caches.open(CACHE_NAME)
            .then(cache => {

                return cache.addAll(FILES_TO_CACHE);

            })
            .then(() => self.skipWaiting())

    );

});


// ESKİ ÖNBELLEKLERİ TEMİZLEME

self.addEventListener("activate", event => {

    event.waitUntil(

        caches.keys().then(cacheNames => {

            return Promise.all(

                cacheNames
                    .filter(name =>
                        name.startsWith("welcome-eu-") &&
                        name !== CACHE_NAME
                    )
                    .map(name => caches.delete(name))

            );

        }).then(() => self.clients.claim())

    );

});


// İNTERNET VE ÖNBELLEK YÖNETİMİ

self.addEventListener("fetch", event => {

    if (
        event.request.method !== "GET" ||
        new URL(event.request.url).origin !== self.location.origin
    ) return;

    event.respondWith(

        fetch(event.request)

            .then(async response => {

                if (response.ok) {

                    const cache = await caches.open(CACHE_NAME);

                    await cache.put(
                        event.request,
                        response.clone()
                    );

                }

                return response;

            })

            .catch(async () => {

                const cachedResponse = await caches.match(
                    event.request,
                    { ignoreSearch: true }
                );

                if (cachedResponse) {
                    return cachedResponse;
                }

                if (event.request.mode === "navigate") {
                    return caches.match("./offline.html");
                }

                return Response.error();

            })

    );

});