"use strict";

const CACHE = "iwate-navi-v400-release3";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./mobile.css",
  "./map-ui.css",
  "./enhancements.css",
  "./v04.css",
  "./v05.css",
  "./v06.css",
  "./v07.css",
  "./v08.css",
  "./v09.css",
  "./v10.css",
  "./v11.css",
  "./v12.css",
  "./v13.css",
  "./v14.css",
  "./v15.css",
  "./v16.js",
  "./v17.js",
  "./v16.css",
  "./v17.css",
  "./v20.css",
  "./v20.js",
  "./v30.css",
  "./v30.js",
  "./v35.css",
  "./v35.js",
  "./v40.css",
  "./v40.js",
  "./data/iwate-v1-matrix.json",
  "./data/official-sites.json",
  "./data/local-areas.json",
  "./data/official-feed.json",
  "./app.js",
  "./v07.js",
  "./v08.js",
  "./v09.js",
  "./v10.js",
  "./v11.js",
  "./v12.js",
  "./v13.js",
  "./v14.js",
  "./v15.js",
  "./assets/iwate-municipalities.geojson",
  "./assets/iwate-municipalities.svg",
  "./manifest.webmanifest",
  "./favicon.svg"
];

async function cacheAppShell() {
  const cache = await caches.open(CACHE);
  await Promise.all(
    APP_SHELL.map(async (asset) => {
      try {
        const response = await fetch(asset, { cache: "reload" });
        if (response.ok) await cache.put(asset, response);
      } catch (error) {
        console.warn("初期キャッシュに失敗しました:", asset, error);
      }
    })
  );
}


self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("install", (event) => {
  event.waitUntil(cacheAppShell().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith("iwate-navi-") && key !== CACHE)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request);
    if (response.ok && response.type === "basic") {
      await cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const cached = await cache.match(request);
    if (cached) return cached;
    if (request.mode === "navigate") {
      return (await cache.match("./index.html")) || Response.error();
    }
    return new Response("オフラインのため、このファイルを取得できません。", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response.ok && response.type === "basic") {
      await cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    return new Response("オフラインのため、このファイルを取得できません。", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate" || request.destination === "document") {
    event.respondWith(networkFirst(request));
    return;
  }

  if (["script", "style"].includes(request.destination)) {
    event.respondWith(networkFirst(request));
    return;
  }

  event.respondWith(cacheFirst(request));
});
