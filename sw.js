/* Ach's Dishes · service worker (8/12/2026, Stefano 21:23-21:29: «è ancora lentissimo… bisogna fare un lavoro di
   reingegnerizzazione come si deve»). Tiene sul telefono quello che è già stato scaricato, così dalla seconda visita il sito si
   apre senza aspettare la rete:
   - la pagina (index.html, classica/): si mostra subito quella salvata e intanto si chiede al sito se ce n'è una nuova
     (senza la cache del browser: «no-cache», il sito risponde «uguale» con poche centinaia di byte); se è nuova la pagina
     aperta propone «Aggiorna» (1/1/2027: non si ricarica più da sola, perdeva il primo tocco);
   - i file con l'impronta nel nome (d/<nome>.<impronta>.json) e le foto con ?v=: non cambiano mai, si prendono dal telefono;
   - gli altri file del sito: quello salvato subito, aggiornato in sottofondo;
   - niente di altri siti (statistiche, mappe): vanno in rete come sempre.
   Quando arriva una pagina nuova si tolgono dal telefono i file con l'impronta che la pagina nuova non usa più.
   Per spegnerlo: pubblicare questo file con SPEGNI = true (si cancella da solo e cancella quello che ha salvato).
   Scritto nel sito da strumenti/scorri_costruisci.py; VERSIONE la mette la costruzione. Prova: strumenti/prova_sw.js. */
"use strict";
var VERSIONE = "1406d0b179", SPEGNI = false;
var C = "achdishes-v1";
var IMPRONTA = /\/d\/[a-z-]+\.[0-9a-f]{10}\.(json|js)$/;  // 23/12/2026: anche d/prod.<impronta>.js (prodotti tutelati a parte)
self.addEventListener("install", function (e) { self.skipWaiting() });
self.addEventListener("activate", function (e) {
  e.waitUntil((SPEGNI ? caches.delete(C).then(function () { return self.registration.unregister() }) :
    caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n !== C && /^achdishes-/.test(n) }).map(function (n) { return caches.delete(n) })) }))
    .then(function () { return self.clients.claim() }));
});
function pagina(u) { return u.pathname === "/" || /\/index\.html$/.test(u.pathname) || /\/classica\/?$/.test(u.pathname) }
/* dopo una pagina nuova: via i file con l'impronta che non nomina più (le pagine aperte da prima li hanno già in memoria) */
function pulisci(testo) {
  var usati = {}, m, re = /d\/[a-z-]+\.[0-9a-f]{10}\.(json|js)\b/g; while ((m = re.exec(testo))) usati[m[0]] = 1;
  try { var nf = JSON.parse((testo.match(/<script type="application\/json" id="nutrif">([^<]*)<\/script>/) || [])[1] || "{}"); Object.keys(nf).forEach(function (k) { usati[nf[k]] = 1 }) } catch (e) { }
  /* 1/1/2027: anche le foto con una versione che la pagina nuova non usa più (prima restavano sul telefono per sempre) */
  var fb = (testo.match(/__scFotoB="([0-9a-f]+)"/) || [])[1], fx = {}; try { fx = JSON.parse((testo.match(/__scFotoX=(\{[^}]*\})/) || [])[1] || "{}") } catch (e) { fb = "" }
  var vecchiaF = function (u) { var k = (u.pathname.match(/^\/scorri\/(f[sg]\/.+)$/) || [])[1]; return !!(fb && k && u.search.indexOf("v=") > 0 && u.search.indexOf("v=" + (fx[k] || fb)) < 0) };
  return caches.open(C).then(function (c) {
    return c.keys().then(function (ks) {
      return Promise.all(ks.filter(function (q) { var u = new URL(q.url), p = u.pathname; return (IMPRONTA.test(p) && !usati[p.slice(1)]) || vecchiaF(u) }).map(function (q) { return c.delete(q) }))
    })
  });
}
var INCORSO = {};
function dallaRete(req, nav, ev, chiave) {
  /* 2/1/2027: una foto sola per volta: se la si richiede è perché la prima richiesta è rimasta appesa, e quella si chiude */
  var opz, k = chiave && /\/scorri\/f[gsmp]\//.test(chiave.url) ? chiave.url : "";
  if (k) { if (INCORSO[k] && chiave !== req) INCORSO[k].abort(); opz = { signal: (INCORSO[k] = new AbortController()).signal } }
  return fetch(req, opz).then(function (r) {
    if (!(r && r.ok && r.type === "basic")) return r;
    var copia = r.clone();
    if (!nav) { var p = caches.open(C).then(function (c) { return c.put(chiave || req, copia) }); if (ev) ev.waitUntil(p.catch(function () { })); return r }
    /* pagina: si salva e, se è diversa da quella mostrata, si avvisa la pagina aperta (che si aggiorna da sola se nessuno
       l'ha ancora toccata, se no propone «Nuova versione») */
    var lavoro = caches.open(C).then(function (c) {
      return c.match(req).then(function (vecchia) {
        return Promise.all([vecchia ? vecchia.text() : null, copia.clone().text()]).then(function (t) {
          return c.put(req, copia).then(function () {
            pulisci(t[1]);
            if (t[0] !== null && t[0] !== t[1]) self.clients.matchAll({ type: "window" }).then(function (cl) { cl.forEach(function (x) { x.postMessage({ achNuova: 1 }) }) });
          });
        });
      });
    }).catch(function () { });
    if (ev) ev.waitUntil(lavoro);
    return r;   /* la pagina arriva subito; salvarla e confrontarla si fa dopo */
  });
}
/* la prima visita: la pagina, appena il service worker è pronto, manda l'elenco di quello che ha già scaricato (dalla cache
   del browser, quindi senza rete in più): lo si salva subito, così già la seconda visita è veloce */
self.addEventListener("message", function (e) {
  var d = e.data || {}; if (!d.achSalva || SPEGNI) return;
  e.waitUntil(caches.open(C).then(function (c) {
    var coda = d.achSalva.slice(0, 400), uno = function (s) {
      var u = new URL(s, self.location.origin); if (u.origin !== self.location.origin || u.pathname === "/sw.js") return null;
      var q = new Request(pagina(u) ? u.origin + u.pathname : u.href);
      return c.match(q).then(function (h) { return h || fetch(q).then(function (r) { if (r.ok && r.type === "basic") return c.put(q, r) }) }).catch(function () { });
    };
    /* 1/1/2027: due per volta: tutti insieme occupavano la rete mentre si apriva la prima ricetta */
    var giro = function () { return coda.length ? Promise.resolve(uno(coda.shift())).then(giro) : null };
    return Promise.all([giro(), giro()]);
  }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request; if (SPEGNI || req.method !== "GET") return;
  var u = new URL(req.url); if (u.origin !== self.location.origin) return;
  if (u.pathname === "/sw.js") return;
  if (/[?&]t=\d/.test(u.search)) return;   /* richieste «senza cache» della pagina (riserva d/<regione>.json?t=…) */
  var fisso = IMPRONTA.test(u.pathname) || /[?&]v=[0-9a-f]+/.test(u.search);
  if (fisso) {   /* non cambia mai: dal telefono, se no dalla rete */
    /* 2/1/2027: «&r=2» è una foto richiesta di nuovo perché la prima richiesta era rimasta appesa: è la stessa foto, si salva col suo nome */
    var vera = /&r=\d+/.test(u.search) ? new Request(u.href.replace(/&r=\d+/, "")) : req;
    e.respondWith(caches.match(vera).then(function (h) { return h || dallaRete(req, false, e, vera) }));
    return;
  }
  var nav = req.mode === "navigate" || pagina(u);
  /* pagina e altri file: subito quello salvato, intanto si aggiorna; senza niente di salvato, dalla rete */
  var chiave = nav ? new Request(u.origin + u.pathname) : req;
  var rete = dallaRete(nav ? new Request(u.origin + u.pathname, { credentials: "same-origin", cache: "no-cache" }) : req, nav, e).catch(function () { return null });
  e.respondWith(caches.match(chiave).then(function (h) { if (h) { e.waitUntil(rete); return h } return rete.then(function (r) { return r || caches.match(chiave).then(function (x) { return x || Response.error() }) }) }));
});
