
const CACHE_NAME = "asas-v12";

const SHELL = [
  "./",
  "./index.html",
  "./registrar.html",
  "./especies.html",
  "./config.html",
  "./sobre.html",
  "./offline.html",
  "./style.css",
  "./manifest.json",
  "./db.js",
  "./nativos.js",
  "./shell.js",
  "./avistamentos.js",
  "./registrar.js",
  "./especies.js",
  "./config.js",
  "./especies.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL))
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(nomes => {
      return Promise.all(
        nomes
          .filter(nome => nome !== CACHE_NAME)
          .map(nome => caches.delete(nome))
      );
    })
  );
});

function networkFirst(request) {
  return fetch(request)
    .then(resposta => {
      if (!resposta.ok) {
        throw new Error("Erro ao carregar arquivo");
      }

      return caches.open(CACHE_NAME).then(cache => {
        cache.put(request, resposta.clone());
        return resposta;
      });
    })
    .catch(() => caches.match(request));
}

function cacheFirst(request) {
  return caches.match(request).then(resposta => {
    if (resposta) {
      return resposta;
    }

    return fetch(request).then(respostaRede => {
      if (!respostaRede.ok) {
        throw new Error("Erro ao carregar arquivo");
      }

      return caches.open(CACHE_NAME).then(cache => {
        cache.put(request, respostaRede.clone());
        return respostaRede;
      });
    });
  });
}

self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);

  if (event.request.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }

  if (url.pathname.endsWith("/especies.json")) {
    event.respondWith(networkFirst(event.request));
    return;
  }

  if (event.request.mode === "navigate") {
    event.respondWith(
      cacheFirst(event.request).catch(() => caches.match("./offline.html"))
    );
    return;
  }

  event.respondWith(cacheFirst(event.request));
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil(clients.openWindow("./"));
});
