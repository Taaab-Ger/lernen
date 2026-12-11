/* ------------------------------------------------------------------
   Lernprogramm – Seminar 2. Semester

   Datenformat einer Frage (siehe fragen-*.js):
   {
     thema:   "Raumbrände",          // Reihe
     blatt:   "Übung 03",            // Übungsblatt
     frage:   "…",                   // Frage (Vorderseite / MC-Frage)
     antwort: "…",                   // ausführliche Musterlösung, HTML erlaubt
     kurz:    "…",                   // kurze richtige Antwort für Multiple Choice
     nah:     "…",                   // falsch, liegt aber nahe an der richtigen Antwort
     falsch:  "…",                   // klar falsch
     quelle:  "VL RB 1, F. 12"
   }

   Lernstand (Leitner-System, 5 Fächer) liegt im Browser unter
   localStorage["lernprogramm.lernstand.v1"]:
   { "<kennung>": { f: Fach 1-5, r: richtig, w: falsch, s: Serie,
                    z: zuletzt (ms), d: wieder fällig ab (ms) } }
------------------------------------------------------------------ */

(function () {
  "use strict";

  var FRAGEN = window.FRAGEN || [];

  // ---------- Hilfsfunktionen ----------
  function $(id) { return document.getElementById(id); }
  function zeige(el) { el.classList.remove("versteckt"); }
  function verstecke(el) { el.classList.add("versteckt"); }

  function mischen(liste) {
    var a = liste.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function schluessel(f) { return f.thema + " · " + f.blatt; }

  /* ==================================================================
     Lernstand – Leitner-System
     ------------------------------------------------------------------
     Jede Frage sitzt in einem von fünf Fächern.
       richtig beantwortet -> ein Fach hoch (länger Pause)
       falsch beantwortet  -> zurück in Fach 1 (kommt sofort wieder)
     Die Wartezeit wächst mit dem Fach, das Auswahlgewicht sinkt.
     Zusätzlich zählt die persönliche Fehlerquote jeder Frage.
  ================================================================== */

  var SPEICHER = "lernprogramm.lernstand.v1";
  var TAG = 86400000;

  //                  –   F1     F2       F3       F4        F5
  var WARTEZEIT    = [0,   0,    1 * TAG, 3 * TAG, 7 * TAG, 16 * TAG];
  var FACH_GEWICHT = [0,  32,   14,       7,       4,        2];
  var FACH_NAME    = ["", "neu oder falsch", "nach 1 Tag", "nach 3 Tagen",
                      "nach 1 Woche", "sitzt"];

  /* ---------- Prüfungstermin ----------
     Die Abstände oben gelten für ein ganzes Semester. Je näher die Prüfung
     rückt, desto kürzer müssen sie werden – sonst terminiert das Programm
     Wiederholungen hinter den Prüfungstag und einzelne Fragen fallen durch.
     Deshalb wird jede Wartezeit auf einen Anteil der Resttage gedeckelt,
     und in den letzten Wochen kommen auch noch nicht fällige Fragen dran. */

  var PRUEFUNG_SCHLUESSEL = "lernprogramm.pruefung";
  var PRUEFUNG_VORGABE = "2027-02-03";
  var DECKEL_ANTEIL = 0.4;          // keine Pause länger als 40 % der Restzeit

  function pruefungLesen() {
    try { return window.localStorage.getItem(PRUEFUNG_SCHLUESSEL) || PRUEFUNG_VORGABE; }
    catch (e) { return PRUEFUNG_VORGABE; }
  }

  function pruefungSchreiben(wert) {
    try { window.localStorage.setItem(PRUEFUNG_SCHLUESSEL, wert); } catch (e) { /* egal */ }
  }

  // Resttage bis zur Prüfung, oder null wenn kein (gültiger, künftiger) Termin gesetzt ist
  function restTage() {
    var roh = pruefungLesen();
    if (!roh) return null;
    var ziel = new Date(roh + "T00:00:00");
    if (isNaN(ziel.getTime())) return null;
    var heute = new Date();
    heute.setHours(0, 0, 0, 0);
    var tage = Math.round((ziel - heute) / TAG);
    return tage > 0 ? tage : null;
  }

  // Wartezeit für ein Fach, gestutzt auf die verbleibende Zeit
  function wartezeit(fach, rest) {
    var basis = WARTEZEIT[fach];
    if (basis === 0 || rest === null) return basis;
    var deckel = Math.max(1, Math.floor(rest * DECKEL_ANTEIL)) * TAG;
    return Math.min(basis, deckel);
  }

  // Wie stark noch nicht fällige Fragen heruntergewichtet werden.
  // Kurz vor der Prüfung soll alles noch einmal durchlaufen.
  function schonlos(rest) {
    if (rest === null) return 0.12;
    if (rest <= 3) return 1.00;     // Endspurt: alles gleich wahrscheinlich
    if (rest <= 7) return 0.60;
    if (rest <= 14) return 0.30;
    return 0.12;
  }

  // Stabile Kennung einer Frage – unabhängig von ihrer Position in der Datei
  function kennung(f) {
    var s = f.thema + "|" + f.blatt + "|" + f.frage;
    var h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36) + "-" + s.length.toString(36);
  }

  var lernstand = {};
  var speicherGeht = true;

  function lernstandLaden() {
    try {
      var roh = window.localStorage.getItem(SPEICHER);
      lernstand = roh ? JSON.parse(roh) : {};
      if (!lernstand || typeof lernstand !== "object") lernstand = {};
    } catch (e) {
      lernstand = {};
      speicherGeht = false;
    }
  }

  function lernstandSichern() {
    if (!speicherGeht) return;
    try { window.localStorage.setItem(SPEICHER, JSON.stringify(lernstand)); }
    catch (e) { speicherGeht = false; }
  }

  // Platzhalter für noch nie beantwortete Fragen – wird nie verändert,
  // damit der Speicher nur Fragen enthält, die auch wirklich geübt wurden.
  var UNBERUEHRT = { f: 1, r: 0, w: 0, s: 0, z: 0, d: 0 };

  function stand(f) {                       // nur lesen
    return lernstand[kennung(f)] || UNBERUEHRT;
  }

  function standAnlegen(f) {                // beim Buchen anlegen
    var k = kennung(f);
    if (!lernstand[k]) lernstand[k] = { f: 1, r: 0, w: 0, s: 0, z: 0, d: 0 };
    return lernstand[k];
  }

  function faellig(e, jetzt) { return e.z === 0 || e.d <= jetzt; }

  function lernstandBuchen(f, ok) {
    var e = standAnlegen(f);
    var jetzt = Date.now();
    if (ok) { e.r++; e.s++; e.f = Math.min(5, e.f + 1); }
    else    { e.w++; e.s = 0; e.f = 1; }
    e.z = jetzt;
    e.d = jetzt + wartezeit(e.f, restTage());
    lernstandSichern();
  }

  // Auswahlgewicht: je niedriger das Fach und je höher die Fehlerquote, desto öfter
  function gewicht(f, jetzt, schon) {
    var e = stand(f);
    var g = FACH_GEWICHT[e.f];
    var versuche = e.r + e.w;
    if (versuche > 0) g *= 1 + 2 * (e.w / versuche);   // bis zu dreifaches Gewicht
    if (e.z === 0) g *= 1.25;                          // noch nie gesehen
    else if (!faellig(e, jetzt)) g *= schon;           // Pause noch nicht vorbei
    return g;
  }

  // Ziehen ohne Zurücklegen, Wahrscheinlichkeit proportional zum Gewicht
  function gewichtetZiehen(liste, anzahl) {
    var jetzt = Date.now();
    var schon = schonlos(restTage());
    var rest = liste.map(function (f) { return { f: f, g: gewicht(f, jetzt, schon) }; });
    var raus = [];
    var n = (anzahl > 0) ? Math.min(anzahl, rest.length) : rest.length;
    for (var k = 0; k < n; k++) {
      var summe = 0, i;
      for (i = 0; i < rest.length; i++) summe += rest[i].g;
      var wurf = Math.random() * summe, lauf = 0, treffer = rest.length - 1;
      for (i = 0; i < rest.length; i++) {
        lauf += rest[i].g;
        if (wurf <= lauf) { treffer = i; break; }
      }
      raus.push(rest[treffer].f);
      rest.splice(treffer, 1);
    }
    return raus;
  }

  function lernstandZaehlen(liste) {
    var jetzt = Date.now();
    var z = [0, 0, 0, 0, 0, 0], neu = 0, dran = 0;
    liste.forEach(function (f) {
      var e = stand(f);
      z[e.f]++;
      if (e.z === 0) neu++;
      else if (faellig(e, jetzt)) dran++;
    });
    return { faecher: z, neu: neu, faellig: dran, gesamt: liste.length };
  }

  function faecherZeichnen() {
    var s = lernstandZaehlen(gewaehlteFragen());
    var wrap = $("faecher");
    wrap.innerHTML = "";
    var maxi = Math.max(1, s.faecher[1], s.faecher[2], s.faecher[3], s.faecher[4], s.faecher[5]);

    for (var i = 1; i <= 5; i++) {
      var sp = document.createElement("div");
      sp.className = "fach stufe-" + i;
      var hoehe = Math.round(s.faecher[i] / maxi * 100);
      sp.innerHTML =
        '<div class="fach-zahl">' + s.faecher[i] + '</div>' +
        '<div class="fach-saeule"><div class="fach-fuell" style="height:' + hoehe + '%"></div></div>' +
        '<div class="fach-name">Fach ' + i + '</div>' +
        '<div class="fach-sub">' + FACH_NAME[i] + '</div>';
      wrap.appendChild(sp);
    }

    var h = $("faecher-hinweis");
    if (!speicherGeht) {
      h.textContent = "Dieser Browser speichert nichts dauerhaft – der Lernstand gilt nur für diese Sitzung.";
    } else if (s.gesamt === 0) {
      h.textContent = "";
    } else if (s.neu === s.gesamt) {
      h.textContent = "Noch kein Lernstand vorhanden – alle " + s.gesamt + " Fragen sind neu.";
    } else {
      h.textContent = s.faellig + " Fragen sind jetzt fällig, " + s.neu + " noch nie gesehen, " +
        s.faecher[5] + " sitzen bereits.";
    }
  }

  function pruefungHinweisSetzen() {
    var el = $("pruefung-hinweis");
    var roh = pruefungLesen();
    if (!roh) {
      el.textContent = "Kein Termin gesetzt – die Abstände laufen nach Semesterplan.";
      return;
    }
    var ziel = new Date(roh + "T00:00:00");
    var datum = isNaN(ziel.getTime()) ? roh
      : ziel.toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
    var rest = restTage();
    if (rest === null) {
      el.textContent = "Der " + datum + " liegt nicht mehr in der Zukunft – " +
        "die Abstände laufen wieder nach Semesterplan.";
      return;
    }

    var liste = gewaehlteFragen();
    var schritte = 0;
    liste.forEach(function (f) { schritte += Math.max(0, 5 - stand(f).f); });
    var proTag = Math.ceil(schritte * 1.35 / rest);

    var text = "Noch " + rest + (rest === 1 ? " Tag" : " Tage") + " bis zum " + datum + ". ";
    if (!liste.length) text += "";
    else if (schritte === 0) text += "Alle gewählten Fragen stehen schon in Fach 5.";
    else text += "Damit die " + liste.length + " gewählten Fragen bis dahin in Fach 5 stehen: " +
                 "etwa " + proTag + " Fragen pro Tag.";
    if (rest <= 14) text += " Endspurt – auch schon Gekonntes kommt jetzt wieder häufiger dran.";
    el.textContent = text;
  }

  // ---------- Zustand ----------
  var zustand = {
    modus: "karten",
    strategie: "klug",
    auswahl: {},        // schluessel -> true/false
    reihe: [],          // aktuelle Fragenliste
    pos: 0,
    richtig: 0,
    falsch: 0,
    protokoll: [],      // {frage, ok} je Versuch
    gesehen: {},        // kennung -> true
    wiedervorlage: {},  // kennung -> true (höchstens einmal je Durchlauf)
    fachVorher: {},     // kennung -> Fach beim Start
    beantwortet: false
  };

  // ---------- Themenliste aufbauen ----------
  var gruppen = {};   // thema -> { blatt -> anzahl }
  FRAGEN.forEach(function (f) {
    if (!gruppen[f.thema]) gruppen[f.thema] = {};
    gruppen[f.thema][f.blatt] = (gruppen[f.thema][f.blatt] || 0) + 1;
  });

  function themenBauen() {
    var wrap = $("themen");
    wrap.innerHTML = "";
    Object.keys(gruppen).forEach(function (thema) {
      var blaetter = gruppen[thema];
      var gesamt = Object.keys(blaetter).reduce(function (s, b) { return s + blaetter[b]; }, 0);

      var box = document.createElement("div");
      box.className = "thema-gruppe";

      var kopf = document.createElement("label");
      kopf.className = "thema-titel";
      var alle = document.createElement("input");
      alle.type = "checkbox";
      alle.checked = true;
      kopf.appendChild(alle);
      kopf.appendChild(document.createTextNode(thema));
      var za = document.createElement("span");
      za.className = "anzahl";
      za.textContent = gesamt + " Fragen";
      kopf.appendChild(za);
      box.appendChild(kopf);

      var liste = document.createElement("div");
      liste.className = "blatt-liste";

      Object.keys(blaetter).sort().forEach(function (blatt) {
        var k = thema + " · " + blatt;
        zustand.auswahl[k] = true;

        var lab = document.createElement("label");
        lab.className = "blatt an";
        var cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = true;
        cb.dataset.k = k;
        lab.appendChild(cb);
        lab.appendChild(document.createTextNode(blatt + " (" + blaetter[blatt] + ")"));
        cb.addEventListener("change", function () {
          zustand.auswahl[k] = cb.checked;
          lab.classList.toggle("an", cb.checked);
          gruppeSyncen(box);
          hinweisSetzen();
        });
        liste.appendChild(lab);
      });

      alle.addEventListener("change", function () {
        liste.querySelectorAll("input[type=checkbox]").forEach(function (cb) {
          cb.checked = alle.checked;
          zustand.auswahl[cb.dataset.k] = alle.checked;
          cb.parentNode.classList.toggle("an", alle.checked);
        });
        hinweisSetzen();
      });

      box.appendChild(liste);
      wrap.appendChild(box);
    });
  }

  function gruppeSyncen(box) {
    var kasten = box.querySelectorAll(".blatt-liste input[type=checkbox]");
    var an = 0;
    kasten.forEach(function (cb) { if (cb.checked) an++; });
    var kopf = box.querySelector(".thema-titel input");
    kopf.checked = an > 0;
    kopf.indeterminate = an > 0 && an < kasten.length;
  }

  function gewaehlteFragen() {
    return FRAGEN.filter(function (f) { return zustand.auswahl[schluessel(f)]; });
  }

  function hinweisSetzen() {
    var n = gewaehlteFragen().length;
    $("start-hinweis").textContent = n === 0
      ? "Bitte mindestens ein Übungsblatt auswählen."
      : n + " Fragen stehen zur Auswahl.";
    $("los").disabled = n === 0;
    faecherZeichnen();
    pruefungHinweisSetzen();
  }

  function alleSetzen(wert) {
    document.querySelectorAll("#themen input[type=checkbox]").forEach(function (cb) {
      cb.checked = wert;
      cb.indeterminate = false;
      if (cb.dataset.k) zustand.auswahl[cb.dataset.k] = wert;
      if (cb.parentNode.classList.contains("blatt")) cb.parentNode.classList.toggle("an", wert);
    });
    hinweisSetzen();
  }

  // ---------- Start ----------
  function starten(fragen) {
    var anzahl = parseInt($("anzahl").value, 10);
    var liste;

    if (fragen) {                                   // „Falsche wiederholen“
      liste = $("mischen").checked ? mischen(fragen) : fragen.slice();
    } else {
      var basis = gewaehlteFragen();
      if (!basis.length) return;
      if (zustand.strategie === "klug") {
        liste = gewichtetZiehen(basis, anzahl);
        liste = $("mischen").checked
          ? mischen(liste)
          : liste.sort(function (a, b) { return stand(a).f - stand(b).f; });
      } else {
        liste = $("mischen").checked ? mischen(basis) : basis.slice();
        if (anzahl > 0 && liste.length > anzahl) liste = liste.slice(0, anzahl);
      }
    }
    if (!liste.length) return;

    zustand.reihe = liste;
    zustand.pos = 0;
    zustand.richtig = 0;
    zustand.falsch = 0;
    zustand.protokoll = [];
    zustand.gesehen = {};
    zustand.wiedervorlage = {};
    zustand.fachVorher = {};
    liste.forEach(function (f) { zustand.fachVorher[kennung(f)] = stand(f).f; });

    verstecke($("start"));
    verstecke($("ergebnis"));
    zeige($("lauf"));
    if (zustand.modus === "karten") { zeige($("karte-modus")); verstecke($("mc-modus")); }
    else { zeige($("mc-modus")); verstecke($("karte-modus")); }
    frageZeigen();
  }

  function frageZeigen() {
    var f = zustand.reihe[zustand.pos];
    var k = kennung(f);
    zustand.beantwortet = false;

    $("zaehler").textContent = (zustand.pos + 1) + " / " + zustand.reihe.length;
    $("fortschritt").style.width = (zustand.pos / zustand.reihe.length * 100) + "%";
    $("p-gut").textContent = zustand.richtig + " richtig";
    $("p-schlecht").textContent = zustand.falsch + " falsch";
    $("p-thema").textContent = f.thema + " · " + f.blatt;

    var pf = $("p-fach");
    if (zustand.gesehen[k]) {
      pf.textContent = "Wiederholung";
      pf.className = "punkt fach erneut";
    } else {
      pf.textContent = "Fach " + stand(f).f;
      pf.className = "punkt fach stufe-" + stand(f).f;
    }
    zustand.gesehen[k] = true;

    if (zustand.modus === "karten") karteZeigen(f);
    else mcZeigen(f);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- Antwort verbuchen ----------
  function antwortVerbuchen(f, ok) {
    if (ok) zustand.richtig++; else zustand.falsch++;
    zustand.protokoll.push({ frage: f, ok: ok });
    lernstandBuchen(f, ok);
    if (!ok && zustand.strategie === "klug") wiedervorlegen(f);
  }

  // Falsch beantwortete Frage kommt im selben Durchlauf noch einmal
  function wiedervorlegen(f) {
    var k = kennung(f);
    if (zustand.wiedervorlage[k]) return;      // höchstens einmal je Durchlauf
    zustand.wiedervorlage[k] = true;
    var ziel = Math.min(zustand.reihe.length, zustand.pos + 4);
    zustand.reihe.splice(ziel, 0, f);
  }

  // ---------- Lernkarten ----------
  function karteZeigen(f) {
    $("karte").classList.remove("um");
    $("frage-vorn").innerHTML = f.frage;
    $("frage-hinten").innerHTML = f.frage;
    $("antwort-hinten").innerHTML = f.antwort;
    $("quelle-hinten").textContent = f.quelle || "";
    verstecke($("karten-knoepfe"));
    sprachUiSetzen(f);
    hoeheAngleichen();
  }

  function hoeheAngleichen() {
    var vorn = $("karte-vorn"), hinten = $("karte-hinten");
    var inhalt = $("karte").querySelector(".karte-inhalt");
    // Erst zurücksetzen, sonst misst man die Höhe der vorigen Karte mit und
    // die Karte wächst über den Durchlauf nur noch, statt sich anzupassen.
    inhalt.style.minHeight = "";
    vorn.style.minHeight = "";
    hinten.style.position = "static";
    var h = Math.max(vorn.offsetHeight, hinten.offsetHeight, 260);
    hinten.style.position = "absolute";
    inhalt.style.minHeight = h + "px";
    vorn.style.minHeight = h + "px";
  }

  function umdrehen() {
    if (zustand.modus !== "karten") return;
    var k = $("karte");
    k.classList.toggle("um");
    if (k.classList.contains("um")) zeige($("karten-knoepfe"));
  }

  function karteBewerten(ok) {
    if (!$("karte").classList.contains("um")) return;
    antwortVerbuchen(zustand.reihe[zustand.pos], ok);
    weiterSchalten();
  }

  /* ================= Gesprochene Antwort bewerten =================
     Die Bewertung zählt, wie viele der in f.begriffe hinterlegten
     Schlüsselbegriffe in der Mitschrift vorkommen. Das ist Begriffsabdeckung,
     kein Sinnverständnis – darum bleibt die Einstufung ins Leitner-Fach
     ausschließlich bei den Knöpfen "Gewusst" und "Nochmal".

     Ein Begriff darf Alternativen mit "|" trennen ("Blausäure|HCN"); es genügt,
     wenn eine davon fällt. Eine leere Begriffsliste heißt: diese Frage wird
     nicht per Sprache bewertet (Rechenaufgaben).                              */

  var SPR_SCHWELLE = 0.78;   // ab dieser Ähnlichkeit gilt ein Wort als getroffen

  // Tief- und hochgestellte Ziffern auf normale bringen, sonst wird aus CO₂
  // beim Normalisieren "co" und der Begriff "CO2" trifft nicht mehr
  var SPR_ZIFFERN = {
    "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4",
    "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9",
    "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4",
    "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9"
  };

  // Gross-/Kleinschreibung, Umlaute und Satzzeichen sollen keine Rolle spielen
  function sprNorm(s) {
    s = String(s == null ? "" : s).toLowerCase();
    s = s.replace(/[₀-₉⁰⁴-⁹¹²³]/g,
                  function (c) { return SPR_ZIFFERN[c] || " "; });
    s = s.replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss");
    s = s.replace(/[^a-z0-9]+/g, " ");
    return s.replace(/^ +| +$/g, "");
  }

  function sprTokens(s) {
    var roh = sprNorm(s).split(" "), aus = [];
    for (var i = 0; i < roh.length; i++) if (roh[i]) aus.push(roh[i]);
    return aus;
  }

  // Levenshtein-Abstand, damit Verhörer wie "Flashower" noch zählen
  function sprDistanz(a, b) {
    var m = a.length, n = b.length, i, j;
    if (m === 0) return n;
    if (n === 0) return m;
    var vor = [], akt = [];
    for (j = 0; j <= n; j++) vor[j] = j;
    for (i = 1; i <= m; i++) {
      akt[0] = i;
      for (j = 1; j <= n; j++) {
        var kosten = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        akt[j] = Math.min(akt[j - 1] + 1, vor[j] + 1, vor[j - 1] + kosten);
      }
      for (j = 0; j <= n; j++) vor[j] = akt[j];
    }
    return vor[n];
  }

  function sprWortTrifft(wort, tokens) {
    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i];
      if (t === wort) return true;
      var kurz = t.length < wort.length ? t : wort;
      var lang = t.length < wort.length ? wort : t;
      // Beugung: "Norm" in "Normen", "Gruppe" in "Gruppen"
      if (kurz.length >= 4 && lang.length - kurz.length <= 3 && lang.indexOf(kurz) === 0) return true;
      // Verhörer: ähnlich genug geschrieben
      if (wort.length >= 4 && lang.length - kurz.length <= 3 &&
          1 - sprDistanz(t, wort) / lang.length >= SPR_SCHWELLE) return true;
    }
    return false;
  }

  // Mehrwortbegriffe: alle Wörter müssen vorkommen, die Reihenfolge ist frei
  function sprBegriffTrifft(begriff, tokens) {
    var alternativen = String(begriff).split("|");
    for (var a = 0; a < alternativen.length; a++) {
      var woerter = sprTokens(alternativen[a]);
      if (!woerter.length) continue;
      var alle = true;
      for (var w = 0; w < woerter.length; w++) {
        if (!sprWortTrifft(woerter[w], tokens)) { alle = false; break; }
      }
      if (alle) return true;
    }
    return false;
  }

  function sprEtikett(begriff) { return String(begriff).split("|")[0]; }

  function sprBewerten(text, f) {
    var begriffe = (f && f.begriffe) || [];
    var tokens = sprTokens(text);
    var getroffen = [], fehlend = [];
    for (var i = 0; i < begriffe.length; i++) {
      if (sprBegriffTrifft(begriffe[i], tokens)) getroffen.push(sprEtikett(begriffe[i]));
      else fehlend.push(sprEtikett(begriffe[i]));
    }
    return {
      gesamt: begriffe.length,
      getroffen: getroffen,
      fehlend: fehlend,
      prozent: begriffe.length ? Math.round(getroffen.length / begriffe.length * 100) : null,
      text: text
    };
  }

  // Für Tests und zum Nachrechnen von aussen zugänglich
  window.SPRACHE = { normalisieren: sprNorm, bewerten: sprBewerten, trifft: sprBegriffTrifft };

  /* ---------- Spracherkennung (Web Speech API) ----------
     Jede Aufnahme bekommt eine eigene Nummer. Alle Ereignisse tragen die Nummer
     ihrer Aufnahme und werden verworfen, sobald eine neue begonnen hat - sonst
     reisst ein verspätetes "onend" der vorigen Frage die nächste Aufnahme ab.
     Neu gestartet wird nie von selbst: iOS lässt start() nur direkt auf einen
     Fingertipp hin zu.                                                        */
  var SprachKlasse = window.SpeechRecognition || window.webkitSpeechRecognition;
  var erkenner = null, hoertZu = false, mitschrift = "", sitzung = 0, beendeUhr = null;

  // Safari auf dem iPhone beendet eine Daueraufnahme ohnehin bei der ersten
  // Sprechpause und liefert im continuous-Betrieb oft gar kein Ergebnis.
  var istIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
               (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  function spracheMoeglich() { return !!SprachKlasse; }

  function mikroAnzeige(an) {
    var b = $("mikro");
    if (an) { b.classList.add("hoert"); $("mikro-text").textContent = "Aufnahme beenden"; }
    else    { b.classList.remove("hoert"); $("mikro-text").textContent = mitschrift ? "Nochmal sprechen" : "Antwort sprechen"; }
  }

  function mitschriftZeigen(t) {
    var m = $("mitschrift");
    if (t) { m.textContent = t; zeige(m); } else { m.textContent = ""; verstecke(m); }
    hoeheAngleichen();
  }

  // Baut eine Erkennung für genau eine Aufnahme. "meine" ist deren Nummer;
  // sobald sitzung weitergezählt hat, sind ihre Ereignisse hinfällig.
  function erkennerBauen(meine) {
    var r = new SprachKlasse();
    r.lang = "de-DE";
    r.continuous = !istIOS;
    r.interimResults = true;
    r.maxAlternatives = 1;

    r.onresult = function (e) {
      if (meine !== sitzung) return;
      var vorlaeufig = "";
      for (var i = e.resultIndex; i < e.results.length; i++) {
        var stueck = e.results[i][0].transcript;
        if (e.results[i].isFinal) mitschrift += stueck + " ";
        else vorlaeufig += stueck;
      }
      mitschriftZeigen(mitschrift + vorlaeufig);
    };

    r.onerror = function (e) {
      if (meine !== sitzung) return;
      var art = e && e.error;
      if (art === "aborted") return;              // das waren wir selbst
      hoertZu = false;
      mikroAnzeige(false);
      var meldung = "Die Spracherkennung hat nicht geantwortet. Bitte noch einmal.";
      if (art === "not-allowed" || art === "service-not-allowed")
        meldung = "Kein Zugriff auf das Mikrofon. Bitte in den Einstellungen für diese Seite erlauben.";
      else if (art === "no-speech") meldung = "Nichts gehört – bitte noch einmal.";
      else if (art === "network")
        meldung = "Die Spracherkennung braucht Internet – offline lässt sie sich nicht nutzen.";
      else if (art === "audio-capture") meldung = "Kein Mikrofon gefunden.";
      $("sprechen-hinweis").textContent = meldung;
    };

    // Ende der Aufnahme - entweder weil wir gestoppt haben oder weil der
    // Browser bei einer Sprechpause von selbst aufhört. Beides wird bewertet,
    // damit die zuletzt erkannten Worte noch mitzählen.
    r.onend = function () {
      if (meine !== sitzung || !hoertZu) return;
      hoertZu = false;
      mikroAnzeige(false);
      sprachAuswerten();
    };

    return r;
  }

  function starteAufnahme(r) { try { r.start(); return true; } catch (x) { return false; } }

  // Laufende Aufnahme entwerten, Mikrofon freigeben, Ereignisse abhängen
  function sitzungVerwerfen() {
    sitzung++;
    hoertZu = false;
    if (beendeUhr) { clearTimeout(beendeUhr); beendeUhr = null; }
    if (erkenner) {
      try { erkenner.abort(); } catch (x) {}
      erkenner = null;
    }
  }

  function mikroStarten() {
    if (!SprachKlasse || hoertZu) return;
    sitzungVerwerfen();                           // Reste der vorigen Frage beseitigen
    var meine = sitzung;
    mitschrift = "";
    mitschriftZeigen("");
    $("sprechen-hinweis").textContent = "";

    erkenner = erkennerBauen(meine);
    if (!starteAufnahme(erkenner)) {
      // Die Instanz hing noch in der vorigen Aufnahme: frische nehmen, aber
      // im selben Fingertipp - sonst verweigert iOS den Start.
      try { erkenner.abort(); } catch (x) {}
      erkenner = erkennerBauen(meine);
      if (!starteAufnahme(erkenner)) {
        erkenner = null;
        $("sprechen-hinweis").textContent =
          "Die Aufnahme ließ sich nicht starten. Bitte noch einmal antippen.";
        return;
      }
    }
    hoertZu = true;
    mikroAnzeige(true);
  }

  function mikroBeenden() {
    if (!hoertZu || !erkenner) return;
    var meine = sitzung;
    mikroAnzeige(false);                          // Punkt hört sofort auf zu pulsen
    try { erkenner.stop(); } catch (x) {}
    // Ausgewertet wird in onend, damit ein letztes Ergebnis noch ankommt.
    // Bleibt onend aus, springt nach kurzer Frist diese Notbremse ein.
    if (beendeUhr) clearTimeout(beendeUhr);
    beendeUhr = setTimeout(function () {
      beendeUhr = null;
      if (meine === sitzung && hoertZu) {
        hoertZu = false;
        mikroAnzeige(false);
        sprachAuswerten();
      }
    }, 1500);
  }

  // Erkennung wegwerfen, ohne zu bewerten (Kartenwechsel, Abbruch)
  function mikroAbbrechen() {
    var liefNoch = hoertZu;
    sitzungVerwerfen();
    if (liefNoch) mikroAnzeige(false);
  }

  function sprachAuswerten() {
    var f = zustand.reihe[zustand.pos];
    if (!f) return;
    var text = mitschrift.replace(/^\s+|\s+$/g, "");
    if (!text) { $("sprechen-hinweis").textContent = "Nichts gehört – bitte noch einmal."; return; }
    bewertungZeigen(sprBewerten(text, f));
    if (!$("karte").classList.contains("um")) umdrehen();
  }

  function bewertungZeigen(e) {
    var kreis = $("bewertung-kreis");
    $("bewertung-prozent").textContent = e.prozent + " %";
    kreis.className = "bewertung-kreis " + (e.prozent >= 80 ? "gut" : e.prozent >= 50 ? "mittel" : "schwach");

    $("bewertung-titel").textContent =
      e.prozent >= 80 ? "Sitzt gut" : e.prozent >= 50 ? "Teilweise getroffen" : "Da fehlt noch viel";
    $("bewertung-sub").textContent =
      e.getroffen.length + " von " + e.gesamt + " Schlüsselbegriffen genannt";

    var liste = $("begriff-liste");
    liste.innerHTML = "";
    function chip(t, ja) {
      var s = document.createElement("span");
      s.className = "begriff " + (ja ? "ja" : "nein");
      s.textContent = (ja ? "✓ " : "• ") + t;
      liste.appendChild(s);
    }
    e.getroffen.forEach(function (t) { chip(t, true); });
    e.fehlend.forEach(function (t) { chip(t, false); });

    $("mitschrift-echo").textContent = "Verstanden: „" + e.text + "“";
    zeige($("bewertung"));
    hoeheAngleichen();
  }

  // Beim Kartenwechsel alles zurücksetzen
  function sprachUiSetzen(f) {
    mikroAbbrechen();
    mitschrift = "";
    verstecke($("bewertung"));
    mitschriftZeigen("");
    $("sprechen-hinweis").textContent = "";
    if (!spracheMoeglich()) { verstecke($("sprechen")); return; }
    zeige($("sprechen"));
    mikroAnzeige(false);
    if (f.begriffe && f.begriffe.length) {
      zeige($("mikro"));
    } else {
      verstecke($("mikro"));
      $("sprechen-hinweis").textContent =
        "Rechenaufgabe – eine gesprochene Antwort lässt sich hier nicht sinnvoll in Prozent bewerten.";
    }
  }

  // ---------- Multiple Choice ----------
  var TASTEN = ["A", "B", "C"];

  function mcZeigen(f) {
    $("mc-frage").innerHTML = f.frage;
    var box = $("mc-optionen");
    box.innerHTML = "";
    verstecke($("mc-aufloesung"));
    verstecke($("weiter"));
    $("mc-aufloesung").classList.remove("war-falsch");

    var optionen = mischen([
      { text: f.kurz, art: "richtig" },
      { text: f.nah, art: "nah" },
      { text: f.falsch, art: "falsch" }
    ]);

    optionen.forEach(function (o, i) {
      var b = document.createElement("button");
      b.className = "mc-option";
      b.type = "button";
      b.dataset.art = o.art;
      var t = document.createElement("span");
      t.className = "mc-taste";
      t.textContent = TASTEN[i];
      var s = document.createElement("span");
      s.innerHTML = o.text;
      b.appendChild(t);
      b.appendChild(s);
      b.addEventListener("click", function () { mcAntworten(o.art, box); });
      box.appendChild(b);
    });
  }

  function mcAntworten(art, box) {
    if (zustand.beantwortet) return;
    zustand.beantwortet = true;

    var f = zustand.reihe[zustand.pos];
    var ok = art === "richtig";
    antwortVerbuchen(f, ok);

    var knoepfe = box.querySelectorAll(".mc-option");
    knoepfe.forEach(function (b) {
      b.disabled = true;
      if (b.dataset.art === "richtig") b.classList.add("richtig");
      else if (!ok && b.dataset.art === art) b.classList.add("falsch");
    });

    var urteil = $("mc-urteil");
    urteil.textContent = ok ? "Richtig" : "Leider falsch";
    urteil.className = "mc-urteil " + (ok ? "gut" : "schlecht");
    $("mc-aufloesung").classList.toggle("war-falsch", !ok);
    $("mc-erklaerung").innerHTML = f.antwort;
    $("mc-quelle").textContent = f.quelle || "";
    zeige($("mc-aufloesung"));
    zeige($("weiter"));
    $("p-gut").textContent = zustand.richtig + " richtig";
    $("p-schlecht").textContent = zustand.falsch + " falsch";
  }

  // ---------- Weiter / Ende ----------
  function weiterSchalten() {
    if (zustand.pos + 1 >= zustand.reihe.length) ergebnisZeigen();
    else { zustand.pos++; frageZeigen(); }
  }

  function ergebnisZeigen() {
    verstecke($("lauf"));
    zeige($("ergebnis"));

    // je Frage zählt der letzte Versuch
    var letzte = {}, reihenfolge = [];
    zustand.protokoll.forEach(function (p) {
      var k = kennung(p.frage);
      if (!(k in letzte)) reihenfolge.push(k);
      letzte[k] = p;
    });
    var eintraege = reihenfolge.map(function (k) { return letzte[k]; });

    var gesamt = eintraege.length;
    var gut = eintraege.filter(function (p) { return p.ok; }).length;
    var prozent = gesamt ? Math.round(gut / gesamt * 100) : 0;
    $("e-prozent").textContent = prozent + " %";
    $("e-unter").textContent = gut + " von " + gesamt + " richtig";

    // Bewegung im Leitner-System
    var hoch = 0, runter = 0;
    eintraege.forEach(function (p) {
      var k = kennung(p.frage);
      var jetzt = stand(p.frage).f, vorher = zustand.fachVorher[k];
      if (vorher === undefined) return;
      if (jetzt > vorher) hoch++;
      else if (jetzt < vorher) runter++;
    });
    var teile = [];
    if (hoch) teile.push(hoch + (hoch === 1 ? " Frage ist aufgestiegen" : " Fragen sind aufgestiegen"));
    if (runter) teile.push(runter + (runter === 1 ? " Frage ist zurück in Fach 1" : " Fragen sind zurück in Fach 1"));
    $("e-lern").textContent = teile.length
      ? "Lernstand gespeichert: " + teile.join(", ") + "."
      : "Lernstand gespeichert.";

    var liste = $("e-liste");
    liste.innerHTML = "";
    eintraege.forEach(function (p) {
      var z = document.createElement("div");
      z.className = "e-zeile " + (p.ok ? "gut" : "falsch");
      var m = document.createElement("span");
      m.className = "e-marke";
      m.textContent = p.ok ? "✓" : "✗";
      var t = document.createElement("span");
      t.innerHTML = p.frage.frage;
      var b = document.createElement("span");
      b.className = "e-blatt";
      b.textContent = "Fach " + stand(p.frage).f;
      z.appendChild(m); z.appendChild(t); z.appendChild(b);
      liste.appendChild(z);
    });

    var offene = eintraege.filter(function (p) { return !p.ok; }).map(function (p) { return p.frage; });
    $("wiederholen").disabled = offene.length === 0;
    $("wiederholen").textContent = offene.length
      ? "Falsche wiederholen (" + offene.length + ")"
      : "Alles richtig";
    $("wiederholen").onclick = function () { if (offene.length) starten(offene); };
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function zumStart() {
    mikroAbbrechen();
    verstecke($("lauf"));
    verstecke($("ergebnis"));
    zeige($("start"));
    faecherZeichnen();
    window.scrollTo({ top: 0 });
  }

  // ---------- Ereignisse ----------
  document.querySelectorAll(".modus").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".modus").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      b.setAttribute("aria-pressed", "true");
      zustand.modus = b.dataset.modus;
    });
  });

  document.querySelectorAll(".strategie").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".strategie").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      b.setAttribute("aria-pressed", "true");
      zustand.strategie = b.dataset.strategie;
      document.body.classList.toggle("ohne-lernstand", zustand.strategie !== "klug");
    });
  });

  $("zuruecksetzen").addEventListener("click", function () {
    if (!window.confirm("Den gespeicherten Lernstand wirklich löschen?\n\nAlle Fragen beginnen danach wieder in Fach 1.")) return;
    lernstand = {};
    try { window.localStorage.removeItem(SPEICHER); } catch (e) { /* egal */ }
    faecherZeichnen();
    statistikSetzen();
  });

  var pruefFeld = $("pruefung");
  pruefFeld.value = pruefungLesen();
  pruefFeld.addEventListener("change", function () {
    pruefungSchreiben(pruefFeld.value);
    pruefungHinweisSetzen();
    faecherZeichnen();
  });

  $("alle-an").addEventListener("click", function () { alleSetzen(true); });
  $("alle-aus").addEventListener("click", function () { alleSetzen(false); });
  $("los").addEventListener("click", function () { starten(null); });
  $("abbrechen").addEventListener("click", zumStart);
  $("neu").addEventListener("click", zumStart);
  $("karte").addEventListener("click", umdrehen);

  // Der Sprechbereich liegt in der Karte: Klicks dort dürfen sie nicht umdrehen
  $("sprechen").addEventListener("click", function (e) { e.stopPropagation(); });
  $("bewertung").addEventListener("click", function (e) { e.stopPropagation(); });
  $("mikro").addEventListener("click", function (e) {
    e.stopPropagation();
    if (hoertZu) mikroBeenden(); else mikroStarten();
  });
  $("gewusst").addEventListener("click", function () { karteBewerten(true); });
  $("nochmal").addEventListener("click", function () { karteBewerten(false); });
  $("weiter").addEventListener("click", weiterSchalten);
  window.addEventListener("resize", function () {
    if (zustand.modus === "karten" && !$("lauf").classList.contains("versteckt")) hoeheAngleichen();
  });

  document.addEventListener("keydown", function (e) {
    if ($("lauf").classList.contains("versteckt")) return;
    if (e.target.tagName === "SELECT" || e.target.tagName === "INPUT") return;

    if (zustand.modus === "karten") {
      // Während der Aufnahme beendet die Leertaste sie, statt die Karte zu drehen
      if (e.code === "Space" && hoertZu) { e.preventDefault(); mikroBeenden(); }
      else if (e.code === "Space") { e.preventDefault(); umdrehen(); }
      else if (e.key === "1") karteBewerten(false);
      else if (e.key === "2") karteBewerten(true);
      else if (e.key === "Enter" && $("karte").classList.contains("um")) karteBewerten(true);
    } else {
      if (!zustand.beantwortet && ["1", "2", "3", "a", "b", "c"].indexOf(e.key.toLowerCase()) >= 0) {
        var i = "123".indexOf(e.key);
        if (i < 0) i = "abc".indexOf(e.key.toLowerCase());
        var b = $("mc-optionen").children[i];
        if (b) b.click();
      } else if (e.key === "Enter" && zustand.beantwortet) {
        e.preventDefault();
        weiterSchalten();
      }
    }
  });

  // ---------- Hochfahren ----------
  function statistikSetzen() {
    var bekannt = 0;
    FRAGEN.forEach(function (f) { if (lernstand[kennung(f)] && lernstand[kennung(f)].z) bekannt++; });
    $("statistik").textContent = FRAGEN.length + " Fragen aus " +
      Object.keys(gruppen).length + " Themenbereichen" +
      (bekannt ? " · " + bekannt + " davon schon geübt." : ".");
  }

  lernstandLaden();
  themenBauen();
  hinweisSetzen();
  statistikSetzen();

  /* ---------- Offlinebetrieb (nur über http/https, nicht bei file://) ---------- */
  if ("serviceWorker" in navigator &&
      (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () { /* ohne Offline weiterarbeiten */ });
    });
  }
})();
