/* Fragen aus dem Übungsblatt „Organisation und Bedarfsplanung 01“ */
window.FRAGEN = (window.FRAGEN || []).concat([

/* ===================== Übung 01 ===================== */
{
  thema:"Organisation und Bedarfsplanung", blatt:"Übung 01",
  frage:"Welche vier <b>Qualitätskriterien</b> der Feuerwehrbedarfsplanung nennt die AGBF Bund (2015)?",
  antwort:"<ol><li><b>Hilfsfrist</b> – Zeit bis zum Eintreffen an der Einsatzstelle</li><li><b>Funktionsstärke</b> – Anzahl der Einsatzkräfte bzw. Funktionen</li><li><b>Einsatzmittel</b> – Fahrzeuge und Geräte</li><li><b>Erreichungsgrad</b> – Zielwert 90 %</li></ol>",
  kurz:"Hilfsfrist, Funktionsstärke, Einsatzmittel und Erreichungsgrad",
  nah:"Hilfsfrist, Funktionsstärke, Einsatzmittel und Alarmverfügbarkeit",
  falsch:"Personalkosten, Fahrzeugalter, Standortzahl und Einwohnerzahl",
  begriffe:["Hilfsfrist","Funktionsstärke","Einsatzmittel","Erreichungsgrad"],
  quelle:"VL BP 2, F. 7"
},
{
  thema:"Organisation und Bedarfsplanung", blatt:"Übung 01",
  frage:"Welche <b>Ziele</b> verfolgt die Feuerwehrbedarfsplanung?",
  antwort:"<ul><li>strategische Ausrichtung der Feuerwehr</li><li><b>Transparenz</b> schaffen – für politische Gremien, Bürger und feuerwehrintern</li><li><b>Sicherheitsniveau</b> definieren (örtliches Schutzziel)</li><li>Leistungsfähigkeit der Feuerwehr überprüfen</li><li><b>Planungssicherheit</b> für Sach- und Personalinvestitionen</li><li>Kostenniveau definieren</li><li>gesetzlichen Auftrag erfüllen (Nachweisdokument, Rechtssicherheit)</li></ul><p>Weiter: Bestandsaufnahme des IST, objektive Bedarfserhebung (SOLL), Schutz vor Unterdimensionierung, Grundlage für die AAO, Bewilligung von Fördermitteln.</p>",
  kurz:"Strategische Ausrichtung, Transparenz, Festlegung von Sicherheits- und Kostenniveau sowie Planungssicherheit",
  nah:"Strategische Ausrichtung, Transparenz und vor allem die Senkung der Personalkosten",
  falsch:"Die Festlegung der Einsatztaktik für jeden einzelnen Einsatz",
  begriffe:["Transparenz","Sicherheitsniveau","Planungssicherheit"],
  quelle:"VL BP 2, F. 3–4"
},
{
  thema:"Organisation und Bedarfsplanung", blatt:"Übung 01",
  frage:"Welche <b>Inhalte</b> hat ein Feuerwehrbedarfsplan?",
  antwort:"<ol><li>Beschreibung des Stadt- bzw. Gemeindegebietes (Gemeindestruktur)</li><li>Darstellung der Risiken: Gefahren- und Risikoanalyse, Analyse des Einsatzgeschehens, Szenarien</li><li>Grundlagen: Festlegung der <b>Planungsziele</b> (Planungsfrist, taktische Einheit, Erreichungsgrad)</li><li>Darstellung des <b>IST-Zustands</b> (Organisation, Standorte, Fahrzeuge, Personal)</li><li>Beschreibung des <b>SOLL-Zustands</b></li><li><b>Abgleich IST ↔ SOLL</b> und Maßnahmenpaket für Personal, Material und Organisation → Maßnahmenliste</li></ol>",
  kurz:"Gemeindestruktur, Risikodarstellung, Planungsziele, IST- und SOLL-Zustand sowie der Abgleich mit Maßnahmenliste",
  nah:"Gemeindestruktur, Risikodarstellung, Planungsziele und der IST-Zustand – ein SOLL-Zustand wird nicht festgelegt",
  falsch:"Die Alarm- und Ausrückeordnung sowie alle Einsatzpläne der Sonderobjekte",
  begriffe:["Planungsziele","IST-Zustands","SOLL-Zustands","Abgleich IST ↔ SOLL"],
  quelle:"VL BP 2, F. 5, 19"
},
{
  thema:"Organisation und Bedarfsplanung", blatt:"Übung 01",
  frage:"Was ist der <b>kritische Wohnungsbrand</b> und wie ist die <b>Hilfsfrist</b> definiert?",
  antwort:"<p><b>Kritischer Wohnungsbrand:</b> Brand im Obergeschoss eines mehrgeschossigen Wohngebäudes mit <b>verrauchten Rettungswegen</b>.</p><p><b>Hilfsfrist:</b> Zeitraum vom <b>Beginn der Notrufabfrage</b> (Aufschalten des Notrufs in der Leitstelle) <b>bis zum Eintreffen</b> an der Einsatzstelle.</p><p>Die Brandentdeckungs- und Meldezeit (ca. 3,5 min) gehört <b>nicht</b> zur Hilfsfrist.</p>",
  kurz:"Brand im Obergeschoss mit verrauchten Rettungswegen; die Hilfsfrist läuft vom Beginn der Notrufabfrage bis zum Eintreffen",
  nah:"Brand im Obergeschoss mit verrauchten Rettungswegen; die Hilfsfrist läuft vom Brandausbruch bis zum Eintreffen",
  falsch:"Ein Kellerbrand ohne Personengefährdung; die Hilfsfrist läuft bis zum Abschluss der Löscharbeiten",
  begriffe:["Kritischer Wohnungsbrand","verrauchten Rettungswegen","Hilfsfrist","Beginn der Notrufabfrage","bis zum Eintreffen"],
  quelle:"VL BP 2, F. 8, 9, 12, 13"
},
{
  thema:"Organisation und Bedarfsplanung", blatt:"Übung 01",
  frage:"Welche <b>Zeitintervalle und Funktionen</b> gelten beim kritischen Wohnungsbrand nach AGBF Bund?",
  antwort:"<table><tr><th>Zeit nach Brandausbruch</th><th>Intervall</th><th>Ereignis</th></tr><tr><td>0 → 3,5 min</td><td>3,5 min</td><td>Brandentdeckungs- und Meldezeit (nicht Teil der Hilfsfrist)</td></tr><tr><td>3,5 → 5 min</td><td>1,5 min</td><td>Gesprächs- und Dispositionszeit</td></tr><tr><td>5 → 13 min</td><td>8 min</td><td>Ausrück- und Anfahrtszeit → <b>Erstangriff: 10 Funktionen</b></td></tr><tr><td>13 → 17 min</td><td>4 min</td><td>Erkundungs- und Entwicklungszeit; 17 min = <b>Reanimationsgrenze</b></td></tr><tr><td>13 → 18 min</td><td>+5 min</td><td><b>Unterstützungseinheit: weitere 6 Funktionen</b></td></tr></table><p class='erg'>Hilfsfrist 1 = 1,5 + 8 = 9,5 min → 10 Funktionen &nbsp;|&nbsp; Hilfsfrist 2 = 14,5 min → insgesamt 16 Funktionen</p><p>Einzuhalten mit einem Erreichungsgrad von 90 %. Die Zeitwerte gehen auf die (umstrittene) ORBIT-Studie von 1978 zurück.</p>",
  kurz:"Nach 9,5 min 10 Funktionen, nach 14,5 min insgesamt 16 Funktionen",
  nah:"Nach 8 min 10 Funktionen, nach 13 min insgesamt 16 Funktionen",
  falsch:"Nach 17 min 9 Funktionen, weitere werden nicht benötigt",
  begriffe:["Erstangriff: 10 Funktionen","Reanimationsgrenze","Unterstützungseinheit: weitere 6 Funktionen"],
  quelle:"VL BP 2, F. 8, 9, 12, 13"
},
{
  thema:"Organisation und Bedarfsplanung", blatt:"Übung 01",
  frage:"Welche <b>Zeitintervalle</b> enthält die Planungsfrist des Feuerwehrbedarfsplans?",
  antwort:"<p>Die Planungsfrist umfasst alle Intervalle vom Eintritt des Notfalls bis zum <b>Wirksamwerden der Maßnahme</b>:</p><table><tr><td>Entdeckungszeit</td><td>Schadensereignis → Kenntnisnahme</td></tr><tr><td>Meldezeit</td><td>Entdecken → Beginn der Notrufmeldung</td></tr><tr><td>Aufschaltzeit</td><td>Auslösen des Notrufs → Signalisierung in der Leitstelle (AGBF: 10 s)</td></tr><tr><td>Anrufwartezeit</td><td>Signalisierung → Gesprächsbeginn</td></tr><tr><td>Gesprächszeit</td><td>Annahme → vollständige Informationsaufnahme</td></tr><tr><td>Dispositionszeit</td><td>Ende der Aufnahme → Alarmierung</td></tr><tr><td>Alarmierungszeit</td><td>Auslösen → Empfang bei den Kräften</td></tr><tr><td>Anfahrt zum Feuerwehrhaus (FF)</td><td>Alarmierung → Eintreffen am Gerätehaus</td></tr><tr><td>Ankleide-/Ausrückzeit</td><td>bis zum Ausrücken des Fahrzeugs</td></tr><tr><td>Anfahrtszeit</td><td>Verlassen des Hauses → Eintreffen am Einsatzort</td></tr><tr><td>Erkundungszeit</td><td>Eintreffen → erster Einsatzbefehl</td></tr><tr><td>Entwicklungszeit</td><td>Einsatzbefehl → Wirksamwerden der Maßnahmen</td></tr></table><p>Zusammenfassungen: <b>Leitstellenzeit</b>, <b>Eintreffzeit</b>, <b>Hilfsfrist</b> und <b>Erkundungs- und Entwicklungszeit</b>.</p>",
  kurz:"Alle Intervalle von der Entdeckungs- und Meldezeit über Leitstellen-, Ausrück- und Anfahrtszeit bis zur Erkundungs- und Entwicklungszeit",
  nah:"Nur die Intervalle von der Notrufaufschaltung bis zum Eintreffen am Einsatzort",
  falsch:"Nur die reine Fahrzeit vom Feuerwehrhaus zum Einsatzort",
  begriffe:["Wirksamwerden der Maßnahme","Leitstellenzeit","Eintreffzeit","Hilfsfrist","Erkundungs","Entwicklungszeit"],
  quelle:"VL BP 2, F. 28–37"
},
{
  thema:"Organisation und Bedarfsplanung", blatt:"Übung 01",
  frage:"Welche <b>taktischen Einheiten</b> nach FwDV 3 gibt es und wie viele Funktionen haben sie?",
  antwort:"<table><tr><th>Einheit</th><th>Funktionen</th><th>Bedeutung</th></tr><tr><td>Selbstständiger Trupp</td><td><b>3</b> (1/2/3)</td><td>kleinste taktische Einheit</td></tr><tr><td>Staffel</td><td><b>6</b> (1/5/6)</td><td>kleinste Einheit für einen Innenangriff mit Atemschutz</td></tr><tr><td>Gruppe</td><td><b>9</b> (1/8/9)</td><td>taktische Grundeinheit, mindestens notwendig für die Ersteinsatzmaßnahmen</td></tr><tr><td>Zug</td><td><b>22</b> (1/3/18/22)</td><td>Zusammenfassung mehrerer Gruppen, Staffeln oder Trupps mit Zugtrupp</td></tr></table>",
  kurz:"Selbstständiger Trupp 3, Staffel 6, Gruppe 9 und Zug 22 Funktionen",
  nah:"Selbstständiger Trupp 2, Staffel 6, Gruppe 9 und Zug 16 Funktionen",
  falsch:"Trupp 3, Staffel 9, Gruppe 12 und Zug 30 Funktionen",
  begriffe:["Trupp","Staffel","Gruppe","Zug","kleinste taktische Einheit","taktische Grundeinheit","Innenangriff","Zugtrupp"],
  quelle:"VL BP 2, F. 41; VL BP 3, F. 12"
},
{
  thema:"Organisation und Bedarfsplanung", blatt:"Übung 01",
  frage:"Was ist der <b>Erreichungsgrad</b> und wie unterscheiden sich planerischer und realer Erreichungsgrad?",
  antwort:"<p><b>Erreichungsgrad:</b> prozentualer Anteil der bemessungsrelevanten Einsätze eines Zeitraums, bei denen die Planungsvorgaben – <b>Planungsfrist/Hilfsfrist und taktische Einheit/Funktionsstärke</b> – eingehalten wurden. Ziel: <b>90 %</b>.</p><ul><li><b>Planerischer Erreichungsgrad:</b> theoretische Zielerreichung aus der Planung (Standorte, Isochronen, Personal) – muss für das planungsrelevante Gebiet immer bei <b>100 %</b> liegen.</li><li><b>Realer Erreichungsgrad:</b> aus Einsatzdaten gemessene Zielerreichung – wird durch unvermeidbare Ausnahmefälle (Verkehr, Witterung, Paralleleinsätze) geschmälert.</li></ul><p>Nur bei einem planerischen Erreichungsgrad von 100 % lässt sich ein realer von 90 % einhalten.</p>",
  kurz:"Anteil der Einsätze, bei denen Frist und Funktionsstärke eingehalten wurden; planerisch 100 %, real angestrebt 90 %",
  nah:"Anteil der Einsätze, bei denen Frist und Funktionsstärke eingehalten wurden; planerisch 90 %, real angestrebt 100 %",
  falsch:"Der Anteil der erfolgreich abgeschlossenen Menschenrettungen",
  begriffe:["Erreichungsgrad","Planungsfrist/Hilfsfrist","taktische Einheit/Funktionsstärke","Planerischer Erreichungsgrad","Realer Erreichungsgrad"],
  quelle:"VL BP 2, F. 14–15, 43–46"
},
{
  thema:"Organisation und Bedarfsplanung", blatt:"Übung 01",
  frage:"Anhand welcher Faktoren werden <b>Bemessungsszenarien</b> erstellt und wofür dienen sie?",
  antwort:"<p>Ein Szenario ist die Annahme eines möglichen Schadensereignisses samt der sich entwickelnden Schadenfolgen. Erstellung anhand von:</p><ul><li><b>Gefahren- und Risikoanalyse</b> (Bebauung, Nutzung, Sonderobjekte, Verkehrswege, Industrie)</li><li><b>Einsatzanalyse</b> (Ereignishäufigkeit, bisheriges Einsatzgeschehen)</li><li><b>„Dennoch“-Szenarien</b> – seltene, aber schwerwiegende Ereignisse, die trotzdem beherrscht werden müssen</li></ul><p><b>Verwendung:</b> Aus ihnen werden Personal und Technik je Einsatzstelle abgeleitet → <b>Planungsziele</b> (Planungsfrist, taktische Einheit, Erreichungsgrad) → Personal und Technik je Standort und Gefahrenklassen des Gemeindegebiets.</p><p>Beispiele: kritischer Wohnungsbrand (16 Funktionen), Auffahrunfall zweier Lkw (10 Funktionen in 9,5 min + 4 nach weiteren 15 min), ABC-Leckage (10 + 10 Funktionen).</p>",
  kurz:"Aus Gefahren- und Risikoanalyse, Einsatzanalyse und „Dennoch“-Szenarien; sie liefern die Planungsziele und den Bedarf je Standort",
  nah:"Aus Gefahren- und Risikoanalyse, Einsatzanalyse und der durchschnittlichen Einsatzzahl der letzten fünf Jahre",
  falsch:"Aus dem Haushaltsplan der Gemeinde und den Fahrzeugpreisen",
  begriffe:["Gefahren","Risikoanalyse","Einsatzanalyse","„Dennoch“-Szenarien","Verwendung","Planungsziele"],
  quelle:"VL BP 2, F. 57–68"
}

]);
