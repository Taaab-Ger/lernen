/* ------------------------------------------------------------------
   Service Worker – macht das Lernprogramm offline verfügbar.

   Strategie: „stale-while-revalidate“.
   Die App startet sofort aus dem Cache und lädt im Hintergrund eine
   frische Fassung nach. Geänderte Fragen sind deshalb beim
   übernächsten Start sichtbar – oder sofort, wenn man VERSION erhöht.
------------------------------------------------------------------ */

var VERSION = "v2";
var CACHE = "lernprogramm-" + VERSION;

var DATEIEN = [
  "./",
  "./index.html",
  "./Lernprogramm.html",
  "./stil.css",
  "./app.js",
  "./fragen-raumbrand.js",
  "./fragen-gefahrstoffe-a.js",
  "./fragen-gefahrstoffe-b.js",
  "./fragen-gefahrstoffe-c.js",
  "./fragen-rettung-wissarbeiten.js",
  "./fragen-bedarfsplanung.js",
  "./Lernkartei.html",
  "./manifest.webmanifest",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      // einzeln, damit eine fehlende Datei nicht die ganze Installation kippt
      return Promise.all(DATEIEN.map(function (d) {
        return c.add(new Request(d, { cache: "reload" })).catch(function () { return null; });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (namen) {
      return Promise.all(namen.map(function (n) {
        if (n !== CACHE && n.indexOf("lernprogramm-") === 0) return caches.delete(n);
        return null;
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var anfrage = e.request;
  if (anfrage.method !== "GET") return;
  if (new URL(anfrage.url).origin !== self.location.origin) return;

  e.respondWith(
    caches.open(CACHE).then(function (c) {
      return c.match(anfrage).then(function (treffer) {
        var ausNetz = fetch(anfrage).then(function (antwort) {
          if (antwort && antwort.status === 200 && antwort.type === "basic") {
            c.put(anfrage, antwort.clone());
          }
          return antwort;
        }).catch(function () {
          // offline: Treffer aus dem Cache, sonst die Startseite
          return treffer || c.match("./Lernprogramm.html");
        });
        return treffer || ausNetz;
      });
    })
  );
});

// Erlaubt der Seite, sofort auf eine neue Fassung umzuschalten
self.addEventListener("message", function (e) {
  if (e.data === "jetzt-aktualisieren") self.skipWaiting();
});
