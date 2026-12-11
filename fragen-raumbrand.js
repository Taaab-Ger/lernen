/* Fragen aus den Übungsblättern „Wissenschaftliche Aspekte der Raumbrände 01–08“ */
window.FRAGEN = (window.FRAGEN || []).concat([

/* ===================== Übung 01 ===================== */
{
  thema:"Raumbrände", blatt:"Übung 01",
  frage:"Wofür steht die Brandklasse B nach DIN EN 2?",
  antwort:"<p><b>B = flüssige oder flüssig werdende Stoffe.</b></p><p>Die Brandklassen im Überblick:</p><ul><li><b>A</b> – feste Stoffe mit Glutbildung</li><li><b>B</b> – flüssige oder flüssig werdende Stoffe</li><li><b>C</b> – Gase</li><li><b>D</b> – Metalle</li><li><b>F</b> – Speiseöle und -fette</li></ul>",
  kurz:"Flüssige oder flüssig werdende Stoffe",
  nah:"Feste Stoffe, die beim Brand schmelzen, einschließlich Speisefette",
  falsch:"Gase und unter Druck verflüssigte Gase",
  begriffe:["B = flüssige|flüssig werdende Stoffe"],
  quelle:"VL RB 1, F. 10–30 (DIN EN 2)"
},
{
  thema:"Raumbrände", blatt:"Übung 01",
  frage:"Welcher Brandklasse ist <b>Pflanzenöl</b> (Speiseöl) zuzuordnen – und welcher <b>Motoröl</b>?",
  antwort:"<p><b>Pflanzenöl = Brandklasse F</b>, denn F umfasst ausschließlich natürliche Speiseöle und -fette (Fettsäureester des Glycerins).</p><p><b>Motoröl = Brandklasse B</b>, denn es ist ein Mineralöl und damit kein Speisefett.</p><p>Der Unterschied ist praktisch wichtig: Fettbrände (F) dürfen nicht mit Wasser gelöscht werden (Fettexplosion).</p>",
  kurz:"Pflanzenöl F, Motoröl B",
  nah:"Pflanzenöl F, Motoröl ebenfalls F",
  falsch:"Pflanzenöl B, Motoröl D",
  begriffe:["Pflanzenöl = Brandklasse F","Motoröl = Brandklasse B"],
  quelle:"VL RB 1, F. 10–30, F. 38"
},
{
  thema:"Raumbrände", blatt:"Übung 01",
  frage:"Welche drei Faktoren sind im Verbrennungsdreieck enthalten?",
  antwort:"<ul><li><b>Brennstoff</b> (brennbarer Stoff)</li><li><b>Sauerstoff</b> (Oxidationsmittel)</li><li><b>Zündenergie</b> (Aktivierungsenergie, ausreichende Temperatur)</li></ul><p>Die Voraussetzungen müssen <b>räumlich und zeitlich zusammentreffen</b> (Koinzidenz), und Brennstoff und Sauerstoff müssen im richtigen Mengenverhältnis vorliegen. Fehlt eine Seite des Dreiecks, kommt es zu keiner Verbrennung – darauf beruht jede Löschwirkung.</p>",
  kurz:"Brennstoff, Sauerstoff und Zündenergie",
  nah:"Brennstoff, Sauerstoff und Wärmeleitung im Bauteil",
  falsch:"Brennstoff, Stickstoff und Umgebungsdruck",
  begriffe:["Brennstoff","Sauerstoff","Zündenergie","zeitlich zusammentreffen"],
  quelle:"VL RB 1, F. 5"
},
{
  thema:"Raumbrände", blatt:"Übung 01",
  frage:"Bis zu welcher Sauerstoffkonzentration können sich <b>Glutbrände</b> in der Regel noch ausbreiten?",
  antwort:"<p>Glutbrände (feste Stoffe) breiten sich noch bis etwa <span class='erg'>4–5 Vol.-% O₂</span> aus. Laut Folie liegt die Sauerstoffgrenzkonzentration bei Feststoffen <b>unter 5 Vol.-%</b>.</p><p>Bei <b>Gasen und Dämpfen</b> liegt sie dagegen bei ca. <b>10 Vol.-%</b>. Flammenbrände erlöschen also deutlich früher als Glutbrände – reine Sauerstoffverdrängung reicht bei Glut oft nicht aus.</p>",
  kurz:"bis etwa 4–5 Vol.-% Sauerstoff",
  nah:"bis etwa 10 Vol.-% Sauerstoff",
  falsch:"bis etwa 17 Vol.-% Sauerstoff",
  begriffe:["unter 5 Vol.-%","Gasen","Dämpfen","10 Vol.-%"],
  quelle:"VL RB 1, F. 44–45"
},
{
  thema:"Raumbrände", blatt:"Übung 01",
  frage:"Mit welcher mittleren Molmasse rechnet man bei <b>Luft</b>, wenn man die Luftvergleichszahl bestimmt?",
  antwort:"<p class='formel'>M(Luft) = 0,78·28 + 0,21·32 + 0,01·40 = <span class='erg'>28,96 g/mol</span></p><p>Bei idealen Gasen verhalten sich die Dichten wie die Molmassen. Die <b>Luftvergleichszahl</b> ist daher M(Gas) / M(Luft). Ist sie größer als 1, breitet sich das Gas nach unten aus, ist sie kleiner als 1, nach oben.</p>",
  kurz:"28,96 g/mol",
  nah:"32,0 g/mol",
  falsch:"18,0 g/mol",
  begriffe:["Luftvergleichszahl"],
  quelle:"VL RB 1, F. 24–25"
},
{
  thema:"Raumbrände", blatt:"Übung 01",
  frage:"Breitet sich <b>Butan (C₄H₁₀)</b> beim Austritt in Luft nach oben oder nach unten aus?",
  antwort:"<p>M(C₄H₁₀) = 4·12 + 10·1 = <b>58 g/mol</b></p><p class='formel'>Luftvergleichszahl = 58 / 28,96 = <span class='erg'>2,00</span></p><p>Butan ist also doppelt so schwer wie Luft und breitet sich <b>nach unten</b> aus. Es sammelt sich bodennah in Senken, Kellern und Kanälen – dort besteht Explosionsgefahr.</p>",
  kurz:"nach unten, die Luftvergleichszahl beträgt 2,00",
  nah:"nach unten, die Luftvergleichszahl beträgt 0,97",
  falsch:"nach oben, Butan ist leichter als Luft",
  begriffe:["58 g/mol","nach unten"],
  quelle:"VL RB 1, F. 24–25"
},
{
  thema:"Raumbrände", blatt:"Übung 01",
  frage:"Wie verhalten sich <b>Kohlenstoffmonoxid (CO)</b> und <b>Acetylen (C₂H₂)</b> beim Austritt in Luft?",
  antwort:"<table><tr><th>Gas</th><th>Molmasse</th><th>M/M(Luft)</th><th>Ausbreitung</th></tr><tr><td>CO</td><td>28 g/mol</td><td>0,97</td><td>nach oben (nur knapp leichter, verteilt sich fast gleichmäßig)</td></tr><tr><td>C₂H₂</td><td>26 g/mol</td><td>0,90</td><td>nach oben</td></tr></table><p>Weil CO fast genau die Dichte von Luft hat, verteilt es sich im Raum nahezu gleichmäßig – ein Grund, warum CO im Brandrauch so gefährlich ist.</p>",
  kurz:"Beide steigen nach oben; CO ist mit 0,97 fast so schwer wie Luft",
  nah:"Beide steigen nach oben; CO ist mit 0,62 deutlich leichter als Luft",
  falsch:"Beide sinken zu Boden, da sie schwerer als Luft sind",
  begriffe:["Molmasse","nach oben","Dichte von Luft","gleichmäßig"],
  quelle:"VL RB 1, F. 24–25"
},

/* ===================== Übung 02 ===================== */
{
  thema:"Raumbrände", blatt:"Übung 02",
  frage:"Wie verhält sich <b>Kohlenstoffdioxid</b> bei Kontakt mit brennenden Metallen?",
  antwort:"<p>CO₂ wirkt bei brennenden Metallen <b>nicht erstickend, sondern als Sauerstofflieferant</b>. Unedle Metalle wie Magnesium haben eine so hohe Affinität zu Sauerstoff, dass sie dem CO₂ den Sauerstoff entziehen:</p><p class='formel'>2 Mg + CO₂ → 2 MgO + C &nbsp;bzw.&nbsp; Mg + CO₂ → MgO + CO</p><ul><li>Die Reaktion ist stark exotherm, der Brand wird also <b>angefacht</b>.</li><li>Es entstehen glühender Kohlenstoff und das brennbare, giftige <b>CO</b>.</li><li>CO₂ ist deshalb <b>kein Löschmittel für Metallbrände</b>. Geeignet sind D-Pulver, trockener Sand oder Salze.</li></ul>",
  kurz:"CO₂ wird reduziert und wirkt als Sauerstofflieferant, der Brand wird angefacht",
  nah:"CO₂ wirkt erstickend, bildet aber giftiges Kohlenstoffmonoxid",
  falsch:"CO₂ reagiert nicht und ist deshalb das Löschmittel der Wahl für Metallbrände",
  begriffe:["sondern als Sauerstofflieferant"],
  quelle:"VL RB 1, F. 27; VL RB 5, F. 47, 52"
},
{
  thema:"Raumbrände", blatt:"Übung 02",
  frage:"Wie berechnet man den Sauerstoffbedarf <b>z</b> für die vollständige Verbrennung von C<sub>m</sub>H<sub>x</sub>O<sub>y</sub>?",
  antwort:"<p class='formel'>C<sub>m</sub>H<sub>x</sub>O<sub>y</sub> + z O₂ → m CO₂ + x/2 H₂O</p><p class='formel'>z = m + x/4 − y/2</p><p><b>Beispiel Isopropanol C₃H₈O:</b> z = 3 + 8/4 − 1/2 = <span class='erg'>4,5</span></p><p class='formel'>C₃H₈O + 4,5 O₂ → 3 CO₂ + 4 H₂O</p>",
  kurz:"z = m + x/4 − y/2",
  nah:"z = m + x/2 − y/4",
  falsch:"z = m + x + y",
  begriffe:[],
  quelle:"VL RB 1, F. 20–23"
},
{
  thema:"Raumbrände", blatt:"Übung 02",
  frage:"Wie berechnet man aus dem Sauerstoffbedarf z die <b>stöchiometrische Konzentration</b> c<sub>st</sub> in Luft?",
  antwort:"<p class='formel'>c<sub>st</sub> = 100 / (1 + z/0,21)</p><p>Der Faktor 0,21 ist der Sauerstoffanteil der Luft.</p><p><b>Beispiel Isopropanol</b> (z = 4,5):</p><p class='formel'>c<sub>st</sub> = 100 / (1 + 4,5/0,21) = 100 / 22,43 = <span class='erg'>4,46 Vol.-%</span></p>",
  kurz:"c<sub>st</sub> = 100 / (1 + z/0,21)",
  nah:"c<sub>st</sub> = 100 / (1 + 0,21/z)",
  falsch:"c<sub>st</sub> = 100 · z · 0,21",
  begriffe:["Beispiel Isopropanol"],
  quelle:"VL RB 1, F. 20–23"
},
{
  thema:"Raumbrände", blatt:"Übung 02",
  frage:"Mit welchen Faktoren schätzt man <b>UEG</b> und <b>OEG</b> aus der stöchiometrischen Konzentration ab?",
  antwort:"<p class='formel'>UEG = 0,55 · c<sub>st</sub> &nbsp;&nbsp;&nbsp; OEG = 3,50 · c<sub>st</sub></p><p><b>Beispiel Phenol C₆H₆O:</b> z = 6 + 6/4 − 1/2 = 7, also c<sub>st</sub> = 100 / (1 + 7/0,21) = 2,91 Vol.-%</p><p class='formel'>UEG = 0,55 · 2,91 = <span class='erg'>1,60 Vol.-%</span></p><p class='formel'>OEG = 3,50 · 2,91 = <span class='erg'>10,2 Vol.-%</span></p>",
  kurz:"UEG = 0,55 · c<sub>st</sub> und OEG = 3,50 · c<sub>st</sub>",
  nah:"UEG = 0,35 · c<sub>st</sub> und OEG = 5,50 · c<sub>st</sub>",
  falsch:"UEG = c<sub>st</sub> − 1 Vol.-% und OEG = c<sub>st</sub> + 1 Vol.-%",
  begriffe:[],
  quelle:"VL RB 1, F. 20–23"
},
{
  thema:"Raumbrände", blatt:"Übung 02",
  frage:"Warum lassen sich Industriefritteusen gut mit <b>Wassernebel</b> löschen, obwohl Wasser im Fettbrand sonst zur Fettexplosion führt?",
  antwort:"<p><b>Fettexplosion mit Wasser:</b> Wasser ist dichter als Fett und sinkt unter die heiße Oberfläche (über 100 °C). Dort kommt es zum Siedeverzug mit schlagartiger Verdampfung (ca. 1 : 1700). Der Dampf reißt brennendes Fett als feine Tröpfchen mit, die sich entzünden.</p><p><b>Wassernebel</b> (0,05–0,5 mm) verhindert genau das:</p><ul><li>Die feinen Tröpfchen haben eine sehr große Oberfläche und <b>verdampfen schon in den Flammen bzw. auf der Oberfläche</b>, bevor sie in das Fett eindringen – kein Siedeverzug unter der Oberfläche.</li><li>Durch die hohe Verdampfungsenthalpie wird stark <b>gekühlt</b>.</li><li>Der Wasserdampf <b>verdrängt den Sauerstoff</b> und wirkt inhibierend.</li><li>Ortsfeste Anlagen bringen eine definierte, kleine Menge gleichmäßig auf.</li></ul>",
  kurz:"Die feinen Tröpfchen verdampfen bereits über der Fettoberfläche, es gibt keinen Siedeverzug im Fett",
  nah:"Der Nebel kühlt das Fett so schnell unter 100 °C ab, dass kein Wasser mehr verdampfen kann",
  falsch:"Wassernebel enthält Netzmittel, die das Wasser schwerer als Fett machen",
  begriffe:["Fettexplosion mit Wasser","Wassernebel","verdrängt den Sauerstoff"],
  quelle:"VL RB 1, F. 31; VL RB 5, F. 11, 37"
},
{
  thema:"Raumbrände", blatt:"Übung 02",
  frage:"Nach welchen Regeln beurteilt man, ob ein Stoff mit <b>leuchtender Flamme</b> und/oder <b>rußend</b> verbrennt?",
  antwort:"<ul><li><b>C-H-Verbindungen</b> nach dem Molverhältnis C : H – 1 : 3 leuchtend, 1 : 2 leuchtend und rußend, 1 : 1 leuchtend und stark rußend.</li><li><b>C-H-O-Verbindungen</b> nach dem Sauerstoffanteil in Massen-% – über 35 % nicht leuchtend (blau), 27–35 % leuchtend, unter 27 % leuchtend und rußend.</li><li><b>Halogenhaltige Stoffe</b> brennen immer mit leuchtender Flamme.</li></ul><p>Je höher der Kohlenstoffanteil, desto stärker die Rußbildung.</p>",
  kurz:"Nach dem C:H-Verhältnis bzw. dem Sauerstoffanteil in Massen-%; Halogenverbindungen brennen immer leuchtend",
  nah:"Nach dem C:H-Verhältnis bzw. dem Sauerstoffanteil in Volumen-%; Halogenverbindungen brennen immer nichtleuchtend",
  falsch:"Nach der Molmasse: Stoffe über 50 g/mol brennen rußend, darunter nichtleuchtend",
  begriffe:["C-H-Verbindungen","C-H-O-Verbindungen","Halogenhaltige Stoffe"],
  quelle:"VL RB 1, F. 39–41"
},
{
  thema:"Raumbrände", blatt:"Übung 02",
  frage:"Wie verbrennt <b>Ethanol (C₂H₆O)</b> und wie <b>Isopropanol (C₃H₈O)</b>?",
  antwort:"<table><tr><th>Stoff</th><th>Sauerstoffanteil</th><th>Flammenverhalten</th></tr><tr><td>Ethanol C₂H₆O</td><td>M = 46 g/mol; 16/46 = <b>34,8 %</b> (27–35 %)</td><td><span class='erg'>leuchtend</span>, nicht rußend</td></tr><tr><td>Isopropanol C₃H₈O</td><td>M = 60 g/mol; 16/60 = <b>26,7 %</b> (unter 27 %)</td><td><span class='erg'>leuchtend und rußend</span> (knapp)</td></tr></table>",
  kurz:"Ethanol leuchtend, Isopropanol leuchtend und (knapp) rußend",
  nah:"Ethanol nichtleuchtend (blau), Isopropanol leuchtend",
  falsch:"Beide verbrennen mit nichtleuchtender blauer Flamme ohne Rußbildung",
  begriffe:["Ethanol","Isopropanol","Sauerstoffanteil","leuchtend","nicht rußend","rußend"],
  quelle:"VL RB 1, F. 39–41"
},
{
  thema:"Raumbrände", blatt:"Übung 02",
  frage:"Wie verbrennt <b>Naphthalin (C₁₀H₈)</b>?",
  antwort:"<p>C : H = 10 : 8 = <b>1 : 0,8</b>, also noch mehr Kohlenstoff als beim Verhältnis 1 : 1.</p><p>Naphthalin verbrennt daher <span class='erg'>leuchtend und stark rußend</span>. Aromaten sind besonders kohlenstoffreich und bilden deshalb viel Ruß.</p>",
  kurz:"leuchtend und stark rußend, da C : H = 1 : 0,8",
  nah:"leuchtend, aber nicht rußend, da C : H = 1 : 3",
  falsch:"mit nichtleuchtender blauer Flamme, da der Sauerstoffanteil über 35 % liegt",
  begriffe:["Naphthalin","kohlenstoffreich","leuchtend","stark rußend","Aromaten"],
  quelle:"VL RB 1, F. 39–41"
},

/* ===================== Übung 03 ===================== */
{
  thema:"Raumbrände", blatt:"Übung 03",
  frage:"Welche zeitlichen Phasen lassen sich bei einem Raumbrand unterscheiden?",
  antwort:"<p>Zwei Hauptphasen mit vier Bereichen:</p><table><tr><th>Hauptphase</th><th>Bereich</th><th>Kennzeichen</th></tr><tr><td><b>1. Entstehungsphase</b></td><td>Zündphase</td><td>Entzündung des Zündinitials, ggf. als Schwelbrand</td></tr><tr><td></td><td>Schwelbrandphase</td><td>langsame Ausbreitung, Rauch steigt mit ca. 1 m/s zur Decke; brandlastkontrolliert</td></tr><tr><td><b>2. Voll entwickelter Brand</b></td><td>Ausbreitungsphase</td><td>Rauchschicht wächst, alle Oberflächen werden thermisch aufbereitet, dann <b>Flashover</b> und <b>Vollbrand</b>; ventilationskontrolliert</td></tr><tr><td></td><td>Abkühlphase</td><td>Brennstoff oder Sauerstoff reichen nicht mehr aus, der Brand klingt ab</td></tr></table>",
  kurz:"Entstehungsphase (Zündung, Schwelbrand) und voll entwickelter Brand (Ausbreitung mit Flashover/Vollbrand, Abkühlphase)",
  nah:"Zündphase, Flashover, Backdraft und Abkühlphase",
  falsch:"Nur zwei Phasen: Brandausbruch und Löschangriff",
  begriffe:["1. Entstehungsphase","2. Voll entwickelter Brand","Flashover","Vollbrand"],
  quelle:"VL RB 2, F. 22, 25–33"
},
{
  thema:"Raumbrände", blatt:"Übung 03",
  frage:"Was unterscheidet eine <b>brandlastkontrollierte</b> von einer <b>ventilationskontrollierten</b> Phase?",
  antwort:"<ul><li><b>Brandlastkontrolliert:</b> Im Raum ist noch ein Überschuss an Luftsauerstoff vorhanden. Den Brandverlauf bestimmen deshalb <b>Menge, Art und Anordnung des Brandguts</b>. Das gilt in der Brandentstehung und wieder in der Abklingphase.</li><li><b>Ventilationskontrolliert:</b> Der Sauerstoff wird knapp. Den Brandverlauf bestimmt jetzt der <b>Volumenstrom der einströmenden Luft</b> durch Öffnungen und Undichtigkeiten – betrifft den Vollbrand nach dem Flashover. Ein plötzliches Öffnen (Versagen von Tür oder Fenster) kann den Brand schlagartig anfachen.</li></ul>",
  kurz:"Brandlastkontrolliert: Sauerstoff im Überschuss, das Brandgut bestimmt den Verlauf. Ventilationskontrolliert: Sauerstoff ist knapp, der Luftstrom bestimmt den Verlauf",
  nah:"Brandlastkontrolliert: der Luftstrom bestimmt den Verlauf. Ventilationskontrolliert: das Brandgut bestimmt den Verlauf",
  falsch:"Brandlastkontrolliert heißt, der Brand wird durch die Feuerwehr begrenzt, ventilationskontrolliert durch die Rauchabzugsanlage",
  begriffe:["Brandlastkontrolliert","Menge","Anordnung des Brandguts","Ventilationskontrolliert","Volumenstrom der einströmenden Luft"],
  quelle:"VL RB 2, F. 23, 33–34"
},
{
  thema:"Raumbrände", blatt:"Übung 03",
  frage:"Bei gleichzeitigem Eintreten welcher Parameter ist mit einem <b>Flashover</b> zu rechnen?",
  antwort:"<ol><li>Heißgastemperatur <b>T ≥ 600 °C</b> unter der Zimmerdecke</li><li>radiative Wärmestromdichte am Boden <b>q̇ ≥ 20 kW/m²</b></li><li>eine <b>raumabhängige Mindestabbrandrate</b>, also ausreichend Pyrolysegase bzw. Brandleistung</li></ol><p>Der Flashover ist der plötzliche Übergang eines räumlich begrenzten Brandes in einen Zustand, in dem <b>alle brennbaren Oberflächen</b> in Brand geraten sind.</p>",
  kurz:"T ≥ 600 °C unter der Decke, Wärmestromdichte am Boden ≥ 20 kW/m² und eine raumabhängige Mindestabbrandrate",
  nah:"T ≥ 300 °C unter der Decke, Wärmestromdichte am Boden ≥ 10 kW/m² und eine raumabhängige Mindestabbrandrate",
  falsch:"Sauerstoffgehalt unter 5 Vol.-% und eine plötzlich geöffnete Tür",
  begriffe:["q̇ ≥ 20 kW/m²","raumabhängige Mindestabbrandrate"],
  quelle:"VL RB 2, F. 31; VL RB 1, F. 7"
},
{
  thema:"Raumbrände", blatt:"Übung 03",
  frage:"In einem Brandversuch wurden <b>2,3 kg Sauerstoff</b> verbraucht. Welche Energiefreisetzung ist damit etwa verbunden?",
  antwort:"<p>Nach <b>Thornton/Huggett</b> werden je verbrauchtem kg O₂ etwa <b>13,1 MJ</b> (± 5 %) freigesetzt – weitgehend unabhängig vom Brennstoff. Darauf beruht die Sauerstoffverbrauchskalorimetrie.</p><p class='formel'>E = 13,1 MJ/kg · 2,3 kg ≈ <span class='erg'>30,1 MJ</span></p><p>Bandbreite ± 5 %: ca. 28,6 – 31,6 MJ</p>",
  kurz:"ca. 30,1 MJ (13,1 MJ je kg verbrauchtem Sauerstoff)",
  nah:"ca. 30,1 kJ (13,1 kJ je kg verbrauchtem Sauerstoff)",
  falsch:"ca. 2,3 MJ, da je kg Sauerstoff 1 MJ frei wird",
  begriffe:["Thornton/Huggett"],
  quelle:"VL RB 2, F. 39"
},
{
  thema:"Raumbrände", blatt:"Übung 03",
  frage:"Im Sauerstoffverbrauchs-Kalorimeter werden ein Rauchgasmassenstrom von <b>0,075 kg/s</b> und eine Sauerstoffkonzentration von <b>15,8 Massen-%</b> gemessen. Welche Wärmefreisetzungsrate liegt vor?",
  antwort:"<p>Der Massenanteil von O₂ in der Zuluft beträgt 23 % (entspricht 20,8 Vol.-%).</p><p class='formel'>Q̇ = 13 100 kJ/kg<sub>O₂</sub> · (x<sub>O₂,zu</sub> − x<sub>O₂,ab</sub>) · ṁ<sub>Rauchgas</sub></p><p class='formel'>Q̇ = 13 100 · (0,23 − 0,158) · 0,075 ≈ <span class='erg'>70,7 kW</span></p>",
  kurz:"ca. 70,7 kW",
  nah:"ca. 155 kW",
  falsch:"ca. 7,1 kW",
  begriffe:[],
  quelle:"VL RB 2, F. 40–41"
},
{
  thema:"Raumbrände", blatt:"Übung 03",
  frage:"Raum A hat eine Öffnung von 3 m Höhe und 1,5 m Breite, Raum B eine von 1,5 m Höhe und 3 m Breite. In welchem Raum ist die Wärmefreisetzungsrate größer und um wie viel?",
  antwort:"<p>Für den ventilationsgesteuerten Raumbrand gilt Q̇<sub>max,v</sub> = 1,57 · χ<sub>O₂</sub> · A<sub>W</sub> · √h<sub>W</sub>, also Q̇ ~ A<sub>W</sub>·√h<sub>W</sub> (<b>Ventilationsfaktor</b>).</p><p>Beide Öffnungen haben dieselbe Fläche A<sub>W</sub> = 4,5 m², aber unterschiedliche Höhen:</p><p class='formel'>Raum A: 4,5 · √3 = 7,79 m<sup>5/2</sup> → Q̇ ≈ 8,6 MW</p><p class='formel'>Raum B: 4,5 · √1,5 = 5,51 m<sup>5/2</sup> → Q̇ ≈ 6,1 MW</p><p class='formel'>Q̇<sub>B</sub> / Q̇<sub>A</sub> = √1,5/√3 = √0,5 = 0,707</p><p>In <span class='erg'>Raum A</span> ist sie größer, in Raum B um <span class='erg'>ca. 29,3 % kleiner</span>. Hohe Öffnungen lassen bei gleicher Fläche mehr Luft einströmen.</p>",
  kurz:"In Raum A; in Raum B ist sie um ca. 29,3 % kleiner",
  nah:"In Raum A; in Raum B ist sie um ca. 50 % kleiner",
  falsch:"In beiden Räumen gleich groß, da die Öffnungsflächen identisch sind",
  begriffe:["Ventilationsfaktor"],
  quelle:"VL RB 2, F. 42–43"
},

/* ===================== Übung 04 ===================== */
{
  thema:"Raumbrände", blatt:"Übung 04",
  frage:"Mit welcher Wärmefreisetzungsrate rechnet man in einer Wohnung nach <b>8 Minuten</b> (quadratisches Brandausbreitungsmodell, α = 0,01172 kW/s²)?",
  antwort:"<p class='formel'>Q̇ = α · t² &nbsp;&nbsp; mit t = 8 min = 480 s</p><p class='formel'>Q̇ = 0,01172 kW/s² · (480 s)² = 0,01172 · 230 400 kW ≈ <span class='erg'>2 700 kW ≈ 2,7 MW</span></p><p>Das entspricht der „mittleren“ Brandentwicklung (Wohnung, Büro, Hotel; t<sub>g</sub> = 300 s bis 1 MW).</p>",
  kurz:"ca. 2 700 kW (2,7 MW)",
  nah:"ca. 5,6 kW, da mit t = 8 min gerechnet wird",
  falsch:"ca. 480 kW, die Wärmefreisetzung wächst linear mit der Zeit",
  begriffe:[],
  quelle:"VL RB 2, F. 46–48"
},
{
  thema:"Raumbrände", blatt:"Übung 04",
  frage:"Mit welcher Brandfläche rechnet man nach <b>10 Minuten</b> bei Zündung in der Raummitte und gleichförmiger Ausbreitung mit <b>0,4 m/min</b>?",
  antwort:"<p>Bei Zündung in der Raummitte breitet sich der Brand kreisförmig aus (φ = 360°):</p><p class='formel'>r = v<sub>aus</sub> · t<sub>Brd</sub> = 0,4 m/min · 10 min = 4 m</p><p class='formel'>A<sub>Brd</sub> = π · r² = π · (4 m)² ≈ <span class='erg'>50,3 m²</span></p>",
  kurz:"ca. 50,3 m²",
  nah:"ca. 25,1 m², da sich der Brand nur halbkreisförmig ausbreitet",
  falsch:"ca. 4 m², der Radius entspricht der Brandfläche",
  begriffe:[],
  quelle:"VL RB 2, F. 49–51"
},
{
  thema:"Raumbrände", blatt:"Übung 04",
  frage:"Warum rechnet man bei Plume-Berechnungen nur mit etwa <b>70 %</b> der Wärmefreisetzungsrate?",
  antwort:"<p>Nur der <b>konvektive Anteil</b> der Wärmefreisetzung erzeugt den Auftrieb im Plume. Etwa <b>30 % werden als Strahlung</b> abgegeben und tragen nicht zum Auftrieb bei.</p><p class='formel'>Q̇<sub>c</sub> = 0,7 · Q̇</p><p>Beispiel: Aus Q̇ = 100 kW wird Q̇<sub>c</sub> = 70 kW. Rechnet man ohne diesen Abzug, erhält man zu hohe Werte für Geschwindigkeit, Temperatur und Massenstrom.</p>",
  kurz:"Weil nur der konvektive Anteil Auftrieb erzeugt; ca. 30 % gehen als Strahlung ab",
  nah:"Weil etwa 30 % der Energie bereits durch die Pyrolyse verbraucht werden",
  falsch:"Weil Messgeräte systematisch 30 % zu hohe Werte anzeigen",
  begriffe:["konvektiver Anteil|konvektive Anteil","Strahlung","70 %|70 Prozent"],
  quelle:"VL RB 2, F. 60–64"
},
{
  thema:"Raumbrände", blatt:"Übung 04",
  frage:"Was ist die <b>Abbrandgeschwindigkeit</b>, in welcher Einheit wird sie angegeben und welchen Wert hat Fichte?",
  antwort:"<p>Die <b>Abbrandgeschwindigkeit</b> (β bzw. v) ist das Fortschreiten der thermischen Zersetzung, also die <b>Verschiebung der Abbrandgrenze pro Zeiteinheit</b> (Abbrandtiefe pro Zeit, eindimensional: β(t) = dA/dt). Einheit: <b>mm/min</b> (DIN EN 1995-1-2). Sie hängt von Oberfläche, Feuchtigkeitsgehalt und Rohdichte ab.</p><ul><li>Nadelholz (ρ ≥ 290 kg/m³), z. B. <b>Fichte: β = <span class='erg'>0,65 mm/min</span></b></li><li>Laubholz (ρ ≥ 450 kg/m³): β = 0,50 mm/min</li></ul>",
  kurz:"Die Abbrandtiefe pro Zeit in mm/min; Fichte ca. 0,65 mm/min",
  nah:"Die Abbrandtiefe pro Zeit in cm/min; Fichte ca. 0,65 cm/min",
  falsch:"Der Masseverlust pro Zeit in kg/s; Fichte ca. 0,65 kg/s",
  begriffe:["Abbrandgeschwindigkeit","mm/min"],
  quelle:"VL RB 2, F. 8–9; VL RB 4, F. 18"
},
{
  thema:"Raumbrände", blatt:"Übung 04",
  frage:"Welche <b>Zonen</b> unterscheidet man von unten nach oben an einem axialsymmetrischen Auftriebsplume?",
  antwort:"<ol><li><b>beständige (kontinuierliche) Flamme</b></li><li><b>unbeständige (intermittierende) Flamme</b></li><li><b>axialsymmetrischer Auftriebsplume</b> mit Vermischungszone</li></ol><p>Über dem Brandherd steigen heiße Gase auf, weil sie eine geringere Dichte als die Umgebungsluft haben. Es bildet sich ein <b>kegelförmiger Freistrahl</b>; an der Kegelmantelfläche wird kalte Luft <b>eingemischt</b>. Dadurch steigen Massen- und Volumenstrom mit der Höhe an, während Temperatur und Geschwindigkeit abnehmen.</p>",
  kurz:"Beständige Flamme, unbeständige (intermittierende) Flamme, Auftriebsplume",
  nah:"Unbeständige Flamme, beständige Flamme, Auftriebsplume",
  falsch:"Rauchschicht, neutrale Schicht, Frischluftschicht",
  begriffe:["beständige (kontinuierliche) Flamme","unbeständige (intermittierende) Flamme","axialsymmetrischer Auftriebsplume","kegelförmiger Freistrahl"],
  quelle:"VL RB 2, F. 60–64"
},

/* ===================== Übung 05 ===================== */
{
  thema:"Raumbrände", blatt:"Übung 05",
  frage:"Mit welchen anorganischen Brandgasen rechnen Sie bei der Verbrennung von <b>PVC (C₂H₃Cl)</b>?",
  antwort:"<p><b>CO, CO₂ und HCl</b>, außerdem Chlor (Cl₂) und Phosgen (COCl₂) sowie Wasser.</p><p><b>Grundsatz (Massenerhaltung):</b> Im Brandrauch können nur Elemente vorkommen, die auch im Brandgut enthalten sind. Bei kohlenstoffhaltigem Brandgut treten CO und CO₂ immer nebeneinander auf.</p>",
  kurz:"CO, CO₂ und HCl, außerdem Cl₂ und Phosgen",
  nah:"CO, CO₂ und HCN, außerdem Cl₂ und Phosgen",
  falsch:"Nur CO₂ und Wasserdampf, da PVC vollständig verbrennt",
  begriffe:["Grundsatz (Massenerhaltung)"],
  quelle:"VL RB 3, F. 5–10"
},
{
  thema:"Raumbrände", blatt:"Übung 05",
  frage:"Welches Brandgas entsteht aus fluorhaltigen Stoffen wie <b>Tetrafluorpropen (C₃H₂F₄)</b> und über welchen Zwischenschritt?",
  antwort:"<p>Es entstehen <b>CO, CO₂ und HF</b>. Zunächst bildet sich <b>Carbonylfluorid COF₂</b>, das mit Luftfeuchtigkeit weiterreagiert:</p><p class='formel'>COF₂ + H₂O → 2 HF + CO₂</p><p>HF ist extrem korrosiv und hochgiftig.</p>",
  kurz:"HF, über das Zwischenprodukt Carbonylfluorid COF₂",
  nah:"HF, über das Zwischenprodukt Phosgen COCl₂",
  falsch:"Elementares Fluor F₂, das direkt aus dem Molekül abgespalten wird",
  begriffe:["Carbonylfluorid COF₂"],
  quelle:"VL RB 3, F. 5–10"
},
{
  thema:"Raumbrände", blatt:"Übung 05",
  frage:"Mit welchen anorganischen Brandgasen rechnen Sie bei brennender <b>Wolle</b> (Keratin: C, H, O, N, S)?",
  antwort:"<p><b>CO, CO₂, NO<sub>x</sub>, HCN und NH₃</b>; wegen des Schwefels im Keratin zusätzlich <b>SO₂ und H₂S</b>.</p><p>NO<sub>x</sub> ist ein Gemisch aus NO (wirkt systemisch), NO₂ (Reizgas) und N₂O (narkotisierend).</p><p><small>Die Angaben zu SO₂/H₂S stammen nicht von den Folien, sondern folgen aus dem Schwefelgehalt des Keratins.</small></p>",
  kurz:"CO, CO₂, NO<sub>x</sub>, HCN und NH₃, wegen des Schwefels auch SO₂ und H₂S",
  nah:"CO, CO₂, NO<sub>x</sub> und HCN, aber keine schwefelhaltigen Gase",
  falsch:"CO, CO₂ und HCl, da Wolle chlorhaltig ist",
  begriffe:["Kohlenstoffmonoxid|CO","Kohlendioxid|CO2","Stickoxide|NOx","Cyanwasserstoff|HCN|Blausäure","Ammoniak|NH3","Schwefeldioxid|SO2","Schwefelwasserstoff|H2S","Schwefel"],
  quelle:"VL RB 3, F. 5–10"
},
{
  thema:"Raumbrände", blatt:"Übung 05",
  frage:"Welche <b>organischen, aromatischen</b> Zersetzungsprodukte entstehen immer bei unvollständiger Verbrennung kohlenstoffhaltiger Materialien?",
  antwort:"<p>Brände sind meist unterventiliert. Unter Sauerstoffmangel reagieren Radikale und kohlenstoffreiche Zwischenprodukte (z. B. Ethin C₂H₂) weiter und bilden Ringe. Dabei entstehen immer:</p><ul><li><b>Einkern-Aromaten</b>: <span class='erg'>Benzol, Toluol, Styrol</span></li><li>durch Ringwachstum <b>polycyclische aromatische Kohlenwasserstoffe (PAK)</b>, z. B. Naphthalin, Phenanthren, Pyren, Benzo(a)pyren</li><li>als Endstufe des Wachstums <b>Ruß</b></li></ul>",
  kurz:"Benzol, Toluol und Styrol, daraus PAK und schließlich Ruß",
  nah:"Methan, Ethan und Propan, daraus PAK und schließlich Ruß",
  falsch:"Ausschließlich Kohlenstoffmonoxid und Kohlenstoffdioxid",
  begriffe:["Einkern-Aromaten"],
  quelle:"VL RB 3, F. 11–18"
},
{
  thema:"Raumbrände", blatt:"Übung 05",
  frage:"Nennen Sie drei <b>polycyclische aromatische Kohlenwasserstoffe (PAK)</b>.",
  antwort:"<ul><li><b>Naphthalin</b> – C₁₀H₈, 2 Ringe</li><li><b>Anthracen</b> – C₁₄H₁₀, 3 Ringe linear</li><li><b>Phenanthren</b> – C₁₄H₁₀, 3 Ringe gewinkelt</li></ul><p>Weitere: Acenaphthylen, Acenaphthen, Fluoren, Fluoranthen, Pyren, Benzo(a)anthracen, Chrysen, Benzo(b)- und Benzo(k)fluoranthen, <b>Benzo(a)pyren</b>, Indeno(1,2,3-cd)pyren, Benzo(ghi)perylen, Dibenz(a,h)anthracen.</p>",
  kurz:"Naphthalin, Anthracen und Phenanthren",
  nah:"Benzol, Toluol und Styrol",
  falsch:"Methanol, Ethanol und Aceton",
  begriffe:["Naphthalin","Anthracen","Phenanthren","Benzo(a)pyren"],
  quelle:"VL RB 3, F. 19–21"
},

/* ===================== Übung 06 ===================== */
{
  thema:"Raumbrände", blatt:"Übung 06",
  frage:"Was bedeutet <b>schwarzer</b> Brandrauch?",
  antwort:"<p>Schwarzer Rauch ist dicht und beißend und hat einen <b>hohen Rußgehalt</b>. Der Rauch ist sehr <b>brennstoffreich und damit selbst brennbar</b> – es besteht die Gefahr einer <b>Rauchgasdurchzündung</b>. Ein dunkelroter Schein zeigt Flammenausbreitung an.</p><p>Die übrigen Farben:</p><table><tr><td><b>Weiß</b></td><td>vorwiegend Wasserdampf, ggf. Pyrolysegase; typisch für den Entstehungsbrand</td></tr><tr><td><b>Hellgrau</b></td><td>Gemisch aus Rauch und Pyrolysegasen, Rußgehalt steigt</td></tr><tr><td><b>Dunkelgrau</b></td><td>unvollständige Verbrennung nimmt stark zu</td></tr></table>",
  kurz:"Hoher Rußgehalt, sehr brennstoffreicher und selbst brennbarer Rauch – Gefahr der Rauchgasdurchzündung",
  nah:"Hoher Rußgehalt bei einer bereits weitgehend vollständigen Verbrennung – der Brand klingt ab",
  falsch:"Überwiegend Wasserdampf, typisch für den Entstehungsbrand",
  begriffe:["hohen Rußgehalt","damit selbst brennbar","Rauchgasdurchzündung","Weiß","Hellgrau","Dunkelgrau"],
  quelle:"VL RB 3, F. 25–28"
},
{
  thema:"Raumbrände", blatt:"Übung 06",
  frage:"Was bedeutet <b>weiß-gelber bis brauner</b> Brandrauch?",
  antwort:"<p>Er besteht aus <b>Pyrolysegasen</b> und ist <b>hochgiftig und leicht entzündlich</b>. Enthalten sind flüchtige organische Verbindungen wie <b>Acrolein, Benzol, Styrol, Isocyanate</b> sowie NO<sub>x</sub>.</p>",
  kurz:"Pyrolysegase – hochgiftig und leicht entzündlich (Acrolein, Benzol, Styrol, Isocyanate, NO<sub>x</sub>)",
  nah:"Überwiegend Wasserdampf mit Beimengungen von Pyrolysegasen, wenig gefährlich",
  falsch:"Reiner Wasserdampf aus der Brandbekämpfung, ungefährlich",
  begriffe:["Pyrolysegasen","leicht entzündlich","Acrolein","Benzol","Styrol","Isocyanate"],
  quelle:"VL RB 3, F. 25–28"
},
{
  thema:"Raumbrände", blatt:"Übung 06",
  frage:"Wie entsteht die <b>neutrale Schicht</b> (neutrale Rauchgasgrenzschicht)?",
  antwort:"<p>Heiße Brandgase sind leichter als Luft und steigen auf. Im oberen Raumbereich sammeln sie sich und bauen einen <b>Überdruck</b> auf, sodass Rauch oben austritt. Unten entsteht dadurch eine <b>Unterdruckzone</b>, in die kalte Frischluft angesaugt wird. Es entsteht eine <b>gegenläufige Strömung</b>: heiß oben hinaus, kalt unten hinein.</p><p>Zwischen Über- und Unterdruckzone liegt die Ebene ohne Druckdifferenz (Einstrom = Ausstrom) – das ist die <b>neutrale Schicht</b>. Sie entspricht ungefähr der <b>Untergrenze der Rauchschicht</b>.</p>",
  kurz:"Als Ebene ohne Druckdifferenz zwischen der oberen Überdruck- und der unteren Unterdruckzone",
  nah:"Als Grenzfläche, an der die Rauchgase dieselbe Temperatur wie die Umgebungsluft haben",
  falsch:"Durch den Löschwassernebel, der die Rauchschicht nach unten drückt",
  begriffe:["Überdruck","Unterdruckzone","gegenläufige Strömung","neutrale Schicht","Untergrenze der Rauchschicht"],
  quelle:"VL RB 3, F. 29–34"
},
{
  thema:"Raumbrände", blatt:"Übung 06",
  frage:"Was lässt sich aus dem <b>Verhalten der neutralen Schicht</b> ableiten?",
  antwort:"<ul><li><b>Schicht senkt sich schrittweise:</b> Der Brand entwickelt sich weiter.</li><li><b>Schicht sinkt plötzlich ab:</b> Der Brand breitet sich schnell aus, ein <b>Flashover steht bevor</b>.</li><li><b>Schicht hebt sich an:</b> Eine <b>Ventilation findet statt</b> (Rauchabzug wirkt).</li></ul><p>Ergänzend lässt sich die Strömung an der Öffnung beurteilen: schnell und turbulent spricht für einen intensiven, ventilationskontrollierten Brand, langsam und laminar für einen Entstehungsbrand.</p>",
  kurz:"Plötzliches Absinken kündigt einen Flashover an, Anheben zeigt wirkende Ventilation",
  nah:"Plötzliches Absinken zeigt wirkende Ventilation, Anheben kündigt einen Flashover an",
  falsch:"Aus der Lage der Schicht lässt sich nur die Raumhöhe, nicht der Brandverlauf ableiten",
  begriffe:["Flashover","Ventilation","Schicht sinkt","Schicht hebt"],
  quelle:"VL RB 3, F. 29–34"
},
{
  thema:"Raumbrände", blatt:"Übung 06",
  frage:"Nennen Sie drei Möglichkeiten der <b>Brandrauchanalytik „vor Ort“</b>.",
  antwort:"<ul><li><b>Wärmebildkamera (WBK):</b> Ein Mikrobolometer erfasst die Infrarotstrahlung; die Absorption ändert den elektrischen Widerstand. Daraus entsteht ein Bild der Oberflächentemperatur – gut für Brandgröße, Fortschritt und Einsturzgefahr.</li><li><b>Prüfröhrchen:</b> „konserviertes Labor“ – eine nasschemische Farbreaktion läuft selbsttätig ab, die Konzentration wird direkt an der Skala abgelesen, eine Kalibrierung entfällt.</li><li><b>Mobile Messgeräte:</b> <b>PID</b> (UV-Licht ionisiert die Moleküle, gemessen wird die Leitfähigkeit), <b>IMS</b> (stoffspezifische Driftzeit der Ionen im elektrischen Feld), <b>Mehrgasmessgeräte</b> für O₂, CO, H₂S, NO/NO₂ usw.</li><li>Außerdem <b>Teststreifen</b> (pH-Papier, Öltestpapier, Spürpapier) und die Beurteilung von Rauchfarbe und -verhalten.</li></ul>",
  kurz:"Wärmebildkamera, Prüfröhrchen und mobile Messgeräte (PID, IMS, Mehrgasmessgerät)",
  nah:"Wärmebildkamera, Prüfröhrchen und Gaschromatographie",
  falsch:"Massenspektrometrie, Ionenchromatographie und Infrarotspektroskopie",
  begriffe:["Wärmebildkamera (WBK)","Prüfröhrchen","Mobile Messgeräte","Mehrgasmessgeräte","Teststreifen"],
  quelle:"VL RB 3, F. 24, 37–47"
},
{
  thema:"Raumbrände", blatt:"Übung 06",
  frage:"Nennen Sie drei Möglichkeiten der Brandrauchanalytik <b>im Labor</b>.",
  antwort:"<ul><li><b>Gaschromatographie (GC):</b> trennt gasförmige oder unzersetzt verdampfbare Stoffgemische auf</li><li><b>Massenspektrometrie (MS)</b>, auch gekoppelt als <b>GC/MS</b>: trennt Ionen nach ihrem Masse-zu-Ladungs-Verhältnis m/z</li><li><b>Infrarotspektroskopie (IR):</b> regt Molekülschwingungen und -rotationen an</li><li><b>Ionenchromatographie (IC):</b> trennt Ionen nach Ladung und Größe, z. B. Chlorid oder Fluorid aus HCl und HF</li></ul>",
  kurz:"Gaschromatographie, Massenspektrometrie (GC/MS) und Infrarotspektroskopie bzw. Ionenchromatographie",
  nah:"Gaschromatographie, Massenspektrometrie und Prüfröhrchen",
  falsch:"Wärmebildkamera, Photoionisationsdetektor und Spürpapier",
  begriffe:["Gaschromatographie (GC)","Massenspektrometrie (MS)","GC/MS","Infrarotspektroskopie (IR)","Ionenchromatographie (IC)"],
  quelle:"VL RB 3, F. 24, 48–69"
},
{
  thema:"Raumbrände", blatt:"Übung 06",
  frage:"Erläutern Sie das Prinzip einer <b>chromatographischen Auftrennung</b>.",
  antwort:"<ul><li>Die Probe wird in einen Trägerstrom gegeben (Trägergas He, N₂ oder H₂ bzw. eine Flüssigkeit) – die <b>mobile Phase</b>.</li><li>Diese wird an einer Trennphase vorbeigeführt, der <b>stationären Phase</b> (bei der GC z. B. die Beschichtung einer 10–200 m langen Kapillarsäule).</li><li>Die Komponenten <b>wechselwirken unterschiedlich stark</b> mit der stationären Phase und haften deshalb unterschiedlich lange – so wird das Gemisch aufgetrennt.</li><li>Sie verlassen die Säule nacheinander, jede nach ihrer <b>Retentionszeit</b>; ein <b>Detektor</b> wandelt sie in ein elektrisches Signal um.</li><li>Ergebnis ist ein <b>Chromatogramm</b>: Die Retentionszeit dient der Identifizierung, die Peakfläche korreliert mit der Konzentration (Kalibrierung nötig).</li></ul>",
  kurz:"Die Komponenten wechselwirken unterschiedlich stark mit der stationären Phase und verlassen die Säule nach ihrer jeweiligen Retentionszeit",
  nah:"Die Komponenten werden nach ihrer Molmasse getrennt und verlassen die Säule in der Reihenfolge steigender Masse",
  falsch:"Die Komponenten werden durch ein elektrisches Feld nach ihrer Ladung abgelenkt und auf einem Detektor abgebildet",
  begriffe:["mobile Phase","stationären Phase","wechselwirken unterschiedlich stark","Retentionszeit","Detektor","Chromatogramm"],
  quelle:"VL RB 3, F. 48–52"
},

/* ===================== Übung 07 ===================== */
{
  thema:"Raumbrände", blatt:"Übung 07",
  frage:"Was versteht man unter einem <b>Baustoff</b>?",
  antwort:"<p><b>Baustoffe</b> sind ungeformte oder geformte, organische oder anorganische Materialien, die natürlich vorkommen oder künstlich hergestellt werden. Aus ihnen werden <b>Bauteile und Bauprodukte</b> hergestellt. Sie haben bestimmte Eigenschaften, z. B. ein bestimmtes Brandverhalten.</p><p><b>Beispiele:</b> Holz, Stahl, Beton/Stahlbeton, Glas, Kunststoffe, natürliche und künstliche Steine, Gipskartonplatten, Dämmstoffe, Mörtel, Aluminium.</p>",
  kurz:"Geformte oder ungeformte, organische oder anorganische Materialien, aus denen Bauteile und Bauprodukte hergestellt werden",
  nah:"Ausschließlich anorganische, nichtbrennbare Materialien, aus denen tragende Bauteile hergestellt werden",
  falsch:"Fertige Bauteile wie Wände, Decken und Stützen",
  begriffe:["Baustoffe","Bauteile","Bauprodukte"],
  quelle:"VL RB 4, F. 4–5"
},
{
  thema:"Raumbrände", blatt:"Übung 07",
  frage:"Welche <b>Baustoffklassen</b> kennt die DIN 4102-1 und wie heißen sie bauaufsichtlich?",
  antwort:"<table><tr><th>Klasse</th><th>Benennung (DIBt)</th><th>Beispiele</th></tr><tr><td><b>A1 / A2</b></td><td><b>nichtbrennbar</b></td><td>Sand, Kies, Beton, Mörtel, Glas, Keramik</td></tr><tr><td><b>B1</b></td><td><b>schwerentflammbar</b></td><td>Gipskartonplatten, Holzwolle-Leichtbauplatten, PVC-Rohre</td></tr><tr><td><b>B2</b></td><td><b>normalentflammbar</b></td><td>Holzwerkstoffe, Dachpappe</td></tr><tr><td><b>B3</b></td><td><b>leichtentflammbar</b></td><td>Holzwolle, Stroh, Papier</td></tr></table><p>Die Euroklassen nach DIN EN 13501-1 lauten A1, A2, B, C, D, E und F.</p>",
  kurz:"A1/A2 nichtbrennbar, B1 schwerentflammbar, B2 normalentflammbar, B3 leichtentflammbar",
  nah:"A1/A2 nichtbrennbar, B1 normalentflammbar, B2 schwerentflammbar, B3 leichtentflammbar",
  falsch:"F 30 feuerhemmend, F 60 hochfeuerhemmend, F 90 feuerbeständig",
  begriffe:["nichtbrennbar","schwerentflammbar","normalentflammbar","leichtentflammbar","Euroklassen"],
  quelle:"VL RB 4, F. 6–8"
},
{
  thema:"Raumbrände", blatt:"Übung 07",
  frage:"Welche <b>Nachteile</b> hat der Baustoff <b>Stahl</b> im Brandfall?",
  antwort:"<ul><li><b>Sehr gute Wärmeleitung:</b> Das Bauteil erwärmt sich schnell und vollständig.</li><li><b>Starke Längenausdehnung:</b> Ein ca. 10 m langes Bauteil dehnt sich bei 500 °C um ca. <b>6,5 cm</b> aus und verschiebt oder zerstört dadurch angrenzende Wände und Auflager.</li><li><b>Festigkeitsverlust</b> mit steigender Temperatur – ab ca. <b>800 °C</b> keine Tragfähigkeit mehr; die Folge ist Verformung oder Einsturz.</li></ul><p>Vorteile sind die hohe Druck-, Biege- und Zugfestigkeit und die Nichtbrennbarkeit (Klasse A, kein Beitrag zur Brandlast).</p>",
  kurz:"Gute Wärmeleitung, starke Längenausdehnung und Festigkeitsverlust – ab ca. 800 °C keine Tragfähigkeit mehr",
  nah:"Gute Wärmeleitung, starke Längenausdehnung und Festigkeitsverlust – ab ca. 300 °C keine Tragfähigkeit mehr",
  falsch:"Stahl ist normalentflammbar (B2) und liefert einen erheblichen Beitrag zur Brandlast",
  begriffe:["Starke Längenausdehnung","Festigkeitsverlust"],
  quelle:"VL RB 4, F. 10"
},
{
  thema:"Raumbrände", blatt:"Übung 07",
  frage:"Warum verhalten sich <b>natürliche Steine</b> im Brand schlechter als <b>künstliche</b>?",
  antwort:"<ul><li><b>Natürliche Steine</b> (Granit, Basalt, Kalkstein, Marmor, Schiefer) sind zwar nicht brennbar, bestehen aber aus <b>unterschiedlichen Mineralien</b>, sind also <b>inhomogen</b>. Sie dehnen sich bei Erwärmung <b>ungleichmäßig</b> aus. Dabei und besonders bei plötzlicher Abkühlung durch Löschwasser entstehen Spannungen – es kommt zu Rissen, Abplatzungen und im schlimmsten Fall zum <b>schlagartigen Einsturz</b>.</li><li><b>Künstliche Steine</b> (ungebrannt: Kalksandstein, Leichtbeton, Beton; gebrannt: Hochlochziegel, Klinker, Dachziegel) sind <b>homogen</b>, dehnen sich gleichmäßiger aus und bekommen weniger Spannungsrisse.</li></ul>",
  kurz:"Natürliche Steine sind inhomogen und dehnen sich ungleichmäßig aus – es drohen Risse, Abplatzungen und Zerspringen",
  nah:"Natürliche Steine sind brennbar, künstliche Steine dagegen nichtbrennbar",
  falsch:"Künstliche Steine leiten die Wärme schlechter, weil sie gebrannt wurden",
  begriffe:["Natürliche Steine","unterschiedlichen Mineralien","schlagartigen Einsturz","Künstliche Steine"],
  quelle:"VL RB 4, F. 11–12"
},
{
  thema:"Raumbrände", blatt:"Übung 07",
  frage:"Warum ist <b>Holz</b> trotz Baustoffklasse B2 (normalentflammbar) sehr feuerwiderstandsfähig?",
  antwort:"<ul><li>Die Außenschicht <b>verkohlt</b> im Brand. Diese <b>Holzkohleschicht wirkt als Schutzmantel</b> mit sehr geringer Wärmeleitfähigkeit und dämmt den Kern gegen die Hitze.</li><li>Der Abbrand läuft deshalb <b>langsam und berechenbar</b> ab (ca. 0,65–0,8 mm/min). Der unverbrannte Restquerschnitt behält seine Festigkeit.</li><li>Holz hat eine hohe Biege-, Druck- und Zugfestigkeit und dehnt sich kaum aus. Anders als Stahl versagt es <b>nicht plötzlich</b>.</li></ul>",
  kurz:"Die verkohlte Außenschicht dämmt den Kern, der Abbrand ist langsam und berechenbar, der Restquerschnitt trägt weiter",
  nah:"Holz entzündet sich erst ab 800 °C und verliert darunter keine Festigkeit",
  falsch:"Holz leitet Wärme sehr gut und verteilt sie deshalb gleichmäßig im Bauteil",
  begriffe:["Holzkohleschicht wirkt als Schutzmantel"],
  quelle:"VL RB 4, F. 18–19"
},
{
  thema:"Raumbrände", blatt:"Übung 07",
  frage:"Welche drei <b>Gruppen von Kunststoffen</b> gibt es und wie verhalten sie sich im Brand?",
  antwort:"<table><tr><th>Gruppe</th><th>Beispiel</th><th>Brandverhalten</th></tr><tr><td><b>Thermoplaste</b></td><td>PVC (Fenster, Dämmplatten)</td><td>erweichen und schmelzen, können brennend abtropfen</td></tr><tr><td><b>Duroplaste</b></td><td>PUR (Dämmschäume)</td><td>temperaturbeständig, nicht plastisch verformbar, zersetzen sich bzw. verkohlen ohne zu schmelzen</td></tr><tr><td><b>Elastomere</b></td><td>FKM (Dichtungsringe)</td><td>weiche Kunststoffe, können abtropfen</td></tr></table><p>Allgemein brennen Kunststoffe etwa so gut wie Holz, die Rauchgase sind aber anders zusammengesetzt (z. B. HCl, HCN).</p>",
  kurz:"Thermoplaste (schmelzen, tropfen ab), Duroplaste (verkohlen ohne zu schmelzen) und Elastomere (weich, können abtropfen)",
  nah:"Thermoplaste (verkohlen ohne zu schmelzen), Duroplaste (schmelzen und tropfen ab) und Elastomere",
  falsch:"Polymere, Monomere und Oligomere",
  begriffe:["Thermoplaste","Duroplaste","Elastomere"],
  quelle:"VL RB 4, F. 21–22"
},
{
  thema:"Raumbrände", blatt:"Übung 07",
  frage:"Wie lautet die <b>Einheits-Temperaturzeitkurve (ETK)</b> und welche Temperatur ergibt sich nach 30 min?",
  antwort:"<p class='formel'>T − T₀ = 345 · lg(8·t + 1) &nbsp;&nbsp;(T in K bzw. °C-Differenz, t in min)</p><p>Werte mit T₀ = 20 °C: ca. <b>576 °C nach 5 min</b>, <b>842 °C nach 30 min</b>, 945 °C nach 60 min und 1006 °C nach 90 min.</p><p>Die Kurve beschreibt die genormte Brandbeanspruchung im Brandofen nach DIN 4102.</p>",
  kurz:"T − T₀ = 345 · lg(8·t + 1); nach 30 min ca. 842 °C",
  nah:"T − T₀ = 345 · lg(8·t + 1); nach 30 min ca. 1006 °C",
  falsch:"T − T₀ = 8 · lg(345·t + 1); nach 30 min ca. 345 °C",
  begriffe:["842 °C|842 Grad","30 min|30 Minuten","DIN 4102","Brandofen","genormte Brandbeanspruchung"],
  quelle:"VL RB 4, F. 23–27"
},
{
  thema:"Raumbrände", blatt:"Übung 07",
  frage:"Was ist die <b>Feuerwiderstandsdauer</b> und wie werden Bauteile danach eingestuft?",
  antwort:"<p>Die <b>Feuerwiderstandsdauer</b> ist die Zeit in Minuten, die ein Bauteil der genormten Brandbeanspruchung (ETK) widersteht, ohne seine Funktionsfähigkeit zu verlieren – also <b>Tragfähigkeit, Raumabschluss und Wärmedämmung</b>.</p><p>Einstufung: <b>feuerhemmend F 30</b>, <b>hochfeuerhemmend F 60</b>, <b>feuerbeständig F 90</b>. Ein Zusatz <b>A, AB, BA oder B</b> gibt die Baustoffklasse der Bestandteile an.</p>",
  kurz:"Die Zeit in Minuten, die das Bauteil der ETK standhält: F 30 feuerhemmend, F 60 hochfeuerhemmend, F 90 feuerbeständig",
  nah:"Die Zeit in Minuten, die das Bauteil der ETK standhält: F 30 feuerbeständig, F 60 hochfeuerhemmend, F 90 feuerhemmend",
  falsch:"Die Temperatur in °C, bei der das Bauteil seine Tragfähigkeit verliert",
  begriffe:["Feuerwiderstandsdauer","Tragfähigkeit","Raumabschluss","Wärmedämmung","feuerhemmend F 30","hochfeuerhemmend F 60","feuerbeständig F 90"],
  quelle:"VL RB 4, F. 23–27"
},
{
  thema:"Raumbrände", blatt:"Übung 07",
  frage:"Wie unterscheidet sich die <b>ETK</b> vom Verlauf eines <b>realen Raumbrandes</b>?",
  antwort:"<ul><li>Die ETK hat <b>keine Entstehungs- bzw. Schwelphase</b>: Sie steigt sofort steil an und danach <b>stetig weiter</b>, ohne jemals abzufallen – es gibt also auch <b>keine Abkühlphase</b>.</li><li>Der reale Raumbrand bleibt zunächst lange bei niedrigen Temperaturen (Zündung, Schwelen). Mit dem Flashover steigt die Temperatur sprunghaft an, im Vollbrand kann sie zeitweise <b>über der ETK</b> liegen. Danach klingt der Brand ab, sobald Brandlast oder Sauerstoff zur Neige gehen.</li><li>Die ETK ist also eine <b>genormte, vergleichbare Prüfbeanspruchung</b> und kein realistischer Brandverlauf.</li></ul>",
  kurz:"Die ETK steigt stetig und fällt nie ab; der reale Brand hat Schwelphase, Flashover und Abklingphase und kann im Vollbrand über der ETK liegen",
  nah:"Die ETK steigt stetig und fällt nie ab; der reale Brand bleibt dabei immer unterhalb der ETK",
  falsch:"Die ETK bildet den realen Brandverlauf einschließlich Abklingphase möglichst genau nach",
  begriffe:["stetig weiter","über der ETK","vergleichbare Prüfbeanspruchung"],
  quelle:"VL RB 4, F. 23–27"
},
{
  thema:"Raumbrände", blatt:"Übung 07",
  frage:"Nennen Sie die vier <b>Typen von Flammschutzmitteln</b>.",
  antwort:"<ol><li><b>Additive Flammschutzmittel:</b> als <b>Zusatzstoffe beigemischt</b>, ohne chemisch gebunden zu sein (z. B. Metallhydroxide, bromierte Additive)</li><li><b>Reaktive Flammschutzmittel:</b> <b>chemisch in das Material eingebaut</b>, also selbst Bestandteil des Polymers (z. B. bromiertes Styrol-Butadien-Copolymer in EPS)</li><li><b>Inhärenter Flammschutz:</b> Das <b>Material selbst ist flammwidrig</b>, ohne Zusatz</li><li><b>Coating:</b> von außen als <b>Beschichtung</b> aufgebracht (z. B. intumeszierende Anstriche)</li></ol>",
  kurz:"Additive, reaktive, inhärenter Flammschutz und Coating",
  nah:"Additive, reaktive, katalytische und inhibierende Flammschutzmittel",
  falsch:"Halogenierte, phosphorhaltige, stickstoffhaltige und anorganische Flammschutzmittel",
  begriffe:["Additive Flammschutzmittel","Zusatzstoffe beigemischt","Reaktive Flammschutzmittel","Inhärenter Flammschutz","Material selbst ist flammwidrig","Coating","Beschichtung"],
  quelle:"VL RB 4, F. 29–31"
},
{
  thema:"Raumbrände", blatt:"Übung 07",
  frage:"Wie wirken <b>halogenierte Flammschutzmittel</b>?",
  antwort:"<p>Flammenreaktionen sind Radikalkettenreaktionen, getragen von den hochenergetischen <b>H·- und OH·-Radikalen</b>. Halogenierte FSM greifen <b>in der Gasphase</b> ein:</p><ol><li>Freisetzung von Halogenradikalen: R–X → R· + X·</li><li>Bildung von Halogenwasserstoff: RH + X· → HX + R·</li><li>Neutralisierung der energiereichen Radikale: HX + H· → H₂ + X· und HX + OH· → H₂O + X·</li></ol><p>X· wird zurückgebildet und wirkt so als <b>Katalysator für den Kettenabbruch</b>. Die Wirksamkeit steigt F &lt; Cl &lt; Br &lt; I; praktisch werden <b>Chlor- und Bromverbindungen</b> eingesetzt. Als <b>Synergist</b> dient oft <b>Antimontrioxid Sb₂O₃</b>.</p>",
  kurz:"Sie fangen in der Gasphase die H·- und OH·-Radikale ab und brechen damit die Radikalkette ab",
  nah:"Sie fangen in der kondensierten Phase die H·- und OH·-Radikale ab und bilden eine Kohleschicht",
  falsch:"Sie spalten Wasser ab und kühlen dadurch die Flamme",
  begriffe:["OH·-Radikalen","in der Gasphase","Katalysator für den Kettenabbruch","Chlor","Bromverbindungen","Synergist","Antimontrioxid Sb₂O₃"],
  quelle:"VL RB 4, F. 33–37"
},

/* ===================== Übung 08 ===================== */
{
  thema:"Raumbrände", blatt:"Übung 08",
  frage:"Definieren Sie den Begriff <b>Löschmittel</b>.",
  antwort:"<p><b>Löschmittel</b> sollen brennbare Stoffe löschen, und zwar passend zu ihrer <b>Brandklasse</b> und zu den <b>vorherrschenden Umfeldbedingungen</b>. Eingesetzt werden sie von Feuerwehren, in automatischen Feuerlöschanlagen sowie in tragbaren Feuerlöschern und mobilen Feuerlöschgeräten.</p><p>Jedes Löschmittel hat eine <b>Hauptlöschwirkung</b> und eventuell <b>Nebenlöschwirkungen</b>.</p>",
  kurz:"Stoffe, die brennbare Stoffe passend zu ihrer Brandklasse und den Umfeldbedingungen löschen",
  nah:"Stoffe, die ausschließlich durch Entzug von Sauerstoff wirken",
  falsch:"Geräte, mit denen die Feuerwehr Wasser an die Brandstelle fördert",
  begriffe:["Löschmittel","Brandklasse","vorherrschenden Umfeldbedingungen","Hauptlöschwirkung","Nebenlöschwirkungen"],
  quelle:"VL RB 5, F. 3–4"
},
{
  thema:"Raumbrände", blatt:"Übung 08",
  frage:"Was ist die <b>Haupt-</b> und was die <b>Nebenlöschwirkung</b> von Wasser?",
  antwort:"<ul><li><b>Hauptlöschwirkung:</b> die Wirkung mit dem <b>größten Einfluss</b> auf die Verbrennung</li><li><b>Nebenlöschwirkung:</b> Wirkungen, die <b>zusätzlich</b> auftreten</li></ul><p><b>Wasser:</b> Hauptlöschwirkung ist das <b>Kühlen</b> (hohe Wärmekapazität und Verdampfungsenthalpie). Nebenlöschwirkungen sind das <b>Ersticken</b> (Wasserfilm deckt ab, Wasserdampf verdrängt Sauerstoff) und das <b>Zerteilen</b> des Brandguts durch einen starken Vollstrahl – Letzteres vergrößert allerdings die Angriffsfläche.</p><p><b>Löschschaum:</b> Hauptlöschwirkung Ersticken, Nebenlöschwirkung Kühlen.</p>",
  kurz:"Hauptlöschwirkung Kühlen, Nebenlöschwirkungen Ersticken und Zerteilen",
  nah:"Hauptlöschwirkung Ersticken, Nebenlöschwirkungen Kühlen und Zerteilen",
  falsch:"Hauptlöschwirkung Inhibition, Nebenlöschwirkung Kühlen",
  begriffe:["Hauptlöschwirkung","größten Einfluss","Nebenlöschwirkung","Wasser","Kühlen","Ersticken","Zerteilen","Löschschaum"],
  quelle:"VL RB 5, F. 4"
},
{
  thema:"Raumbrände", blatt:"Übung 08",
  frage:"Nennen Sie Vor- und Nachteile des Hauptlöschmittels <b>Wasser</b>.",
  antwort:"<p><b>Vorteile</b></p><ul><li>stärkste Kühlwirkung: Verdampfungsenthalpie 2257 kJ/kg bei 100 °C, spezifische Wärmekapazität 4,2 kJ/(kg·K)</li><li>hohe Oberflächenspannung, dadurch große Wurfweite und -höhe</li><li>klassisches A-Löschmittel (ca. 90 % aller Brände sind A-Brände)</li><li>preiswert, ungiftig, nahezu unerschöpflich, einfach zu transportieren</li></ul><p><b>Nachteile</b></p><ul><li>hoher Gefrierpunkt: zugefrorene Entnahmestellen, Glatteis, geplatzte Rohre</li><li>Wasserschaden; kontaminiertes Löschwasser muss zurückgehalten und entsorgt werden</li><li>elektrisch leitfähig</li><li>ausgeschlossen bei Metallbränden (Wasserstoffbildung), Fettbränden (Fettexplosion) sowie bei CaC₂ oder Alkalimetallen</li></ul>",
  kurz:"Vorteil: stärkste Kühlwirkung (2257 kJ/kg, 4,2 kJ/(kg·K)); Nachteil: leitfähig, gefriert, ungeeignet für Metall- und Fettbrände",
  nah:"Vorteil: stärkste Erstickungswirkung; Nachteil: leitfähig, gefriert, ungeeignet für Metall- und Fettbrände",
  falsch:"Vorteil: universell für alle Brandklassen einsetzbar; Nachteil: sehr teuer in der Beschaffung",
  begriffe:["Kühlwirkung","Verdampfungsenthalpie","Wärmekapazität","Oberflächenspannung","Wurfweite","A-Löschmittel","Gefrierpunkt","elektrisch leitfähig"],
  quelle:"VL RB 5, F. 7–8, 34, 51–56"
},
{
  thema:"Raumbrände", blatt:"Übung 08",
  frage:"Nennen Sie die vier <b>Anwendungsarten</b> für Wasser und wässrige Löschmittel mit ihren Tröpfchengrößen.",
  antwort:"<table><tr><th>Anwendungsart</th><th>Tröpfchengröße</th><th>Merkmale</th></tr><tr><td><b>Vollstrahl</b></td><td>geschlossener Strahl</td><td>große Wurfweite, hohe Auftreffwucht, dringt tief ein; aber geringe Kühlwirkung, hoher Wasserverbrauch</td></tr><tr><td><b>Sprühstrahl</b></td><td>0,5–1,5 mm</td><td>größere Oberfläche, bessere Kühlung, weniger Wasserverbrauch</td></tr><tr><td><b>Wassernebel</b></td><td>0,05–0,5 mm</td><td>sehr große Kühlwirkung, Inhibition, geringer Wasserschaden; geringe Wurfweite</td></tr><tr><td><b>Aerosol</b></td><td>unter 0,05 mm</td><td>für Flüssigkeits- und Gasbrände, starke Inhibition; kaum Wurfweite, nicht für Glutbrände</td></tr></table>",
  kurz:"Vollstrahl, Sprühstrahl (0,5–1,5 mm), Wassernebel (0,05–0,5 mm) und Aerosol (unter 0,05 mm)",
  nah:"Vollstrahl, Sprühstrahl (5–15 mm), Wassernebel (0,5–5 mm) und Aerosol (unter 0,5 mm)",
  falsch:"Vollstrahl, Schwerschaum, Mittelschaum und Leichtschaum",
  begriffe:["Vollstrahl","Sprühstrahl","Wassernebel","Aerosol"],
  quelle:"VL RB 5, F. 10–11, 35–38"
},
{
  thema:"Raumbrände", blatt:"Übung 08",
  frage:"Wie sind <b>Tenside</b> aufgebaut und wie kommt es dadurch zur Schaumbildung?",
  antwort:"<p><b>Aufbau:</b> Tenside sind <b>amphiphil</b>:</p><ul><li>Die polare <b>Kopfgruppe</b> ist <b>hydrophil</b> (lipophob).</li><li>Der unpolare <b>Alkylrest</b> ist <b>hydrophob</b> (lipophil).</li></ul><p>Sie lagern sich an der <b>Grenzfläche zweier Phasen</b> an und <b>senken die Grenzflächenspannung</b>. Ab der kritischen Mizellenkonzentration bilden sie <b>Mizellen</b>.</p><p><b>Schaumbildung:</b> Schaum ist eine <b>Dispersion von Gasblasen in einer flüssigen Phase</b>. Beim Verschäumen lagern sich die Tenside an beiden Oberflächen jeder Flüssigkeitslamelle an und bilden eine <b>Doppelschicht</b>. Dadurch reißen die Lamellen nicht ein und die Blasen verschmelzen nicht (keine Koaleszenz). Mit der Zeit läuft Flüssigkeit ab und es entsteht <b>Polyederschaum</b>.</p>",
  kurz:"Amphiphil: hydrophile Kopfgruppe und hydrophober Alkylrest; sie stabilisieren die Lamellen und senken die Oberflächenspannung",
  nah:"Amphiphil: hydrophobe Kopfgruppe und hydrophiler Alkylrest; sie stabilisieren die Lamellen",
  falsch:"Tenside sind Gase, die beim Verschäumen in das Wasser eingeblasen werden",
  begriffe:["Kopfgruppe","Alkylrest","Grenzfläche zweier Phasen","senken die Grenzflächenspannung","Mizellen","Schaumbildung","Doppelschicht","Polyederschaum"],
  quelle:"VL RB 5, F. 12, 16–17"
},
{
  thema:"Raumbrände", blatt:"Übung 08",
  frage:"Was ist die <b>Verschäumungszahl (VZ)</b> und wie werden Schäume danach eingeteilt?",
  antwort:"<p>Die <b>Verschäumungszahl</b> ist das Verhältnis von erzeugtem Schaumvolumen zu eingesetztem Volumen Schaummittellösung:</p><p class='formel'>VZ = V<sub>Schaum</sub> / V<sub>Schaummittellösung</sub></p><ul><li><b>Schwerschaum:</b> VZ ≤ 20</li><li><b>Mittelschaum:</b> 20 &lt; VZ ≤ 200</li><li><b>Leichtschaum:</b> VZ &gt; 200</li></ul>",
  kurz:"Schaumvolumen je Volumen Schaummittellösung: Schwerschaum bis 20, Mittelschaum bis 200, Leichtschaum darüber",
  nah:"Schaumvolumen je Volumen Schaummittellösung: Schwerschaum bis 200, Mittelschaum bis 2000, Leichtschaum darüber",
  falsch:"Der Anteil des Schaummittels im Wasser in Prozent",
  begriffe:["Verschäumungszahl","Schwerschaum","Mittelschaum","Leichtschaum"],
  quelle:"VL RB 5, F. 18–19"
},
{
  thema:"Raumbrände", blatt:"Übung 08",
  frage:"Was gibt die <b>Wasserhalbzeit (WHZ)</b> an?",
  antwort:"<p>Die <b>Wasserhalbzeit</b> ist ein Maß für die <b>Schaumbeständigkeit</b>. Sie gibt an, nach welcher Zeit die <b>Hälfte der Flüssigkeit</b> aus dem Schaum ausgetreten (abgelaufen) ist.</p><p>Je länger die WHZ, desto stabiler der Schaum und desto länger wirkt er kühlend und abdeckend.</p>",
  kurz:"Die Zeit, nach der die Hälfte der Flüssigkeit aus dem Schaum abgelaufen ist – ein Maß für die Schaumbeständigkeit",
  nah:"Die Zeit, nach der sich das Schaumvolumen halbiert hat – ein Maß für die Verschäumungszahl",
  falsch:"Die Zeit, die das Schaummittel zum Mischen mit Wasser benötigt",
  begriffe:["Wasserhalbzeit","Schaumbeständigkeit","Hälfte der Flüssigkeit"],
  quelle:"VL RB 5, F. 18–19"
},
{
  thema:"Raumbrände", blatt:"Übung 08",
  frage:"Wie wirkt <b>BC-Löschpulver</b> und woraus besteht es?",
  antwort:"<p><b>Zusammensetzung:</b> NaHCO₃, K₂SO₄ oder KHCO₃, Korngröße 2–200 µm; für Flüssigkeits- und Gasbrände.</p><p><b>Löschwirkung:</b> Es wirkt <b>„antikatalytisch“</b> durch <b>heterogene Inhibition</b>, also durch <b>Kettenabbruch (Wandeffekt)</b>. Die Pulverkörner sind der „dritte Stoßpartner“ und nehmen die Energie rekombinierender Radikale auf:</p><p class='formel'>H· + H· → H₂ &nbsp;&nbsp; und &nbsp;&nbsp; H· + OH· → H₂O</p><p>Der Radikalkettenmechanismus der Flamme bricht dadurch ab.</p>",
  kurz:"Antikatalytisch durch heterogene Inhibition (Kettenabbruch am Pulverkorn, Wandeffekt)",
  nah:"Antikatalytisch durch homogene Inhibition in der Gasphase",
  falsch:"Durch Kühlung, da das Pulver auf der heißen Oberfläche verdampft",
  begriffe:["„antikatalytisch“","heterogene Inhibition","Kettenabbruch (Wandeffekt)"],
  quelle:"VL RB 5, F. 22–23"
},
{
  thema:"Raumbrände", blatt:"Übung 08",
  frage:"Worin unterscheidet sich die Löschwirkung von <b>ABC-Pulver</b> von der des BC-Pulvers?",
  antwort:"<p><b>ABC-Löschpulver</b> (NH₄H₂PO₄ und (NH₄)₂SO₄) ist für Feststoff-, Flüssigkeits- und Gasbrände geeignet.</p><ul><li>Bei <b>Flammenbränden</b> wirkt es wie BC-Pulver <b>antikatalytisch</b> (heterogene Inhibition).</li><li>Bei <b>Glutbränden</b> <b>schmilzt</b> es zusätzlich auf der heißen Oberfläche und bildet eine <b>Sinterschicht</b>, die das Brandgut vom Sauerstoff abschließt – es wirkt also <b>erstickend</b>.</li></ul>",
  kurz:"Zusätzlich zur Inhibition schmilzt es bei Glutbränden und bildet eine erstickende Sinterschicht",
  nah:"Zusätzlich zur Inhibition kühlt es Glutbrände durch Abspaltung von Kristallwasser",
  falsch:"Es wirkt ausschließlich erstickend und hat keine inhibierende Wirkung",
  begriffe:["ABC-Löschpulver","Flammenbränden","Glutbränden","Sinterschicht"],
  quelle:"VL RB 5, F. 22–23"
},
{
  thema:"Raumbrände", blatt:"Übung 08",
  frage:"Woraus besteht <b>Metallbrandpulver (D-Pulver)</b> und wie wirkt es?",
  antwort:"<ul><li><b>Zusammensetzung:</b> <b>Natriumchlorid NaCl</b> und andere Alkalimetallchloride (z. B. KCl)</li><li><b>Löschwirkung:</b> Das Pulver <b>schmilzt</b> auf dem brennenden Metall und bildet eine <b>Sinterschicht</b> (Kruste), die den Sauerstoff ausschließt – das Metall wird <b>erstickt</b>. Dazu kommt ein leichter Kühleffekt.</li><li>Es ist das einzige genormte Löschmittel für Metallbrände und wird <b>weich und drucklos</b> aufgetragen (z. B. mit einer Pulverbrause), damit das Metall nicht aufgewirbelt wird.</li></ul>",
  kurz:"Aus NaCl und anderen Alkalimetallchloriden; es schmilzt zu einer erstickenden Sinterschicht",
  nah:"Aus NH₄H₂PO₄; es schmilzt zu einer erstickenden Sinterschicht",
  falsch:"Aus Natriumhydrogencarbonat; es wirkt antikatalytisch durch Kettenabbruch",
  begriffe:["Natriumchlorid NaCl","Sinterschicht"],
  quelle:"VL RB 5, F. 24, 66"
},
{
  thema:"Raumbrände", blatt:"Übung 08",
  frage:"Nennen Sie je zwei Vor- und Nachteile von <b>chemischen Löschgasen</b>.",
  antwort:"<p><b>Vorteile</b></p><ul><li>universell verwendbar (Brandklassen A–F)</li><li>schon geringe Konzentrationen reichen</li><li>elektrisch isolierend, löschen rückstandsfrei</li><li>großteils ungiftig; neue Halone zerstören die Ozonschicht nicht</li></ul><p><b>Nachteile</b></p><ul><li>alte Halone (1211, 1301) zerstören die Ozonschicht und sind seit dem Montreal-Protokoll (1989) verboten</li><li>neue Halone löschen schlechter und tragen teilweise zum Treibhauseffekt bei</li><li>nur stationär einsetzbar</li><li>bei hohen Temperaturen können saure Zersetzungsprodukte entstehen (z. B. HF)</li></ul><p>Löschwirkung: homogene Inhibition (Kettenabbruch) und Ersticken durch Sauerstoffverdrängung.</p>",
  kurz:"Vorteile: rückstandsfrei und elektrisch isolierend. Nachteile: nur stationär einsetzbar, alte Halone schädigen die Ozonschicht",
  nah:"Vorteile: rückstandsfrei und auch mobil im Feuerlöscher einsetzbar. Nachteile: stark giftig, deshalb nur in unbesetzten Räumen",
  falsch:"Vorteile: sehr günstig und unbegrenzt verfügbar. Nachteile: starke Rückstandsbildung und Wasserschaden",
  begriffe:["universell verwendbar","elektrisch isolierend","rückstandsfrei","Halone","Ozonschicht","Montreal-Protokoll","stationär","homogene Inhibition"],
  quelle:"VL RB 5, F. 5, 25–27, 46"
}

]);
