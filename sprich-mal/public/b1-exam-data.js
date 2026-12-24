
const mk=(part,context,rows)=>rows.map(([q,opts,a,extra={}])=>({part,context,q,opts,a,...extra}));
const audio={
 h11:'Guten Tag, Frau Berger. Hier ist die Praxis Dr. Weber. Ihr Termin am Mittwoch muss leider auf Donnerstag um zehn Uhr verschoben werden. Bitte bringen Sie Ihre Versichertenkarte mit. Vielen Dank.',
 h12:'Guten Tag, Frau Neumann. Hier spricht Herr König von der Nordversicherung. Wir haben Ihre Unterlagen erhalten. Leider fehlt noch die Bescheinigung über Ihren letzten Arbeitgeber. Bitte senden Sie sie uns bis Freitag per E-Mail.',
 h13:'Und nun zu den Veranstaltungstipps: Am Wochenende findet im Stadtpark ein großes Straßenfest statt. Auf der A drei gibt es zwischen Zentrum und Flughafen wegen eines Unfalls zehn Kilometer Stau.',
 h14:'Achtung, eine wichtige Information für die Reisegruppe nach Basel: Der Zug über Freiburg fällt heute aus. Bitte benutzen Sie den Regionalzug um 14 Uhr auf Gleis acht. Ihre Reiseleitung erwartet Sie dort.',
 h15:'Und nun das Wetter: Im Westen bleibt es in der Nacht trocken. Im Osten ziehen starke Gewitter auf, örtlich mit Sturmböen. Die Temperaturen liegen zwischen zwölf und siebzehn Grad.',
 h2:'Herzlich willkommen im Stadtmuseum. Mein Name ist Herr Kramer. Wegen des schönen Frühlingswetters sind heute viele Menschen draußen, deshalb ist es hier ungewöhnlich ruhig. Unser Rundgang dauert ungefähr zwei Stunden. Zuerst besuchen wir gemeinsam die Hauptausstellung zur Geschichte der Stadt. Danach können Sie die Fotoausstellung im zweiten Stock oder die Musiksammlung ansehen. Um 16 Uhr treffen wir uns wieder am Eingang neben dem Café. Ihre Taschen können Sie an der Garderobe abgeben. Nach dem Besuch empfehle ich Ihnen einen Spaziergang durch den historischen Park. Dort gibt es auch einen schönen Biergarten.',
 h3:'Florian: Wie war dein Wochenende, Miriam? Miriam: Sehr schön! Am Samstag war ich mit meiner Schwester am See. Wir wollten eigentlich schwimmen, aber das Wasser war zu kalt. Florian: Und was habt ihr dann gemacht? Miriam: Wir haben Fahrräder gemietet und sind am Ufer entlanggefahren. Später haben wir in einem kleinen Restaurant gegessen. Florian: War es teuer? Miriam: Nein, das Tagesmenü war günstig. Am Sonntag musste ich leider lernen, weil ich am Montag eine Prüfung hatte. Florian: Hast du sie bestanden? Miriam: Ja, zum Glück. Ich war zuerst nervös, aber die Aufgaben waren leichter als erwartet.',
 h4:'Moderator: Willkommen zur Diskussion. Heute sprechen wir über autofreie Innenstädte. Frau Keller, warum unterstützen Sie die Idee? Frau Keller: Die Luft wäre sauberer und es gäbe weniger Lärm. Kinder könnten sicherer Fahrrad fahren. Herr Braun: Ich bin dagegen. Viele Geschäfte brauchen Kundinnen und Kunden, die mit dem Auto kommen. Außerdem sind Parkplätze für ältere Menschen und Menschen mit Mobilitätseinschränkungen wichtig. Moderator: Könnte ein besserer öffentlicher Verkehr helfen? Frau Keller: Ja, Busse und Bahnen sollten häufiger fahren und günstiger sein. Herr Braun: Das wäre sinnvoll, aber auf dem Land gibt es oft keine gute Verbindung. Moderator: Was ist mit Lieferverkehr? Frau Keller: Lieferfahrzeuge sollten bestimmte Zeiten bekommen. Herr Braun: Kleine Betriebe brauchen flexible Lösungen, sonst steigen ihre Kosten. Moderator: Vielleicht könnte man zuerst einzelne Straßen testen und die Erfahrungen auswerten. Beide: Das wäre ein möglicher Kompromiss.'
};
window.B1_EXAM={
Lesen:{minutes:65,parts:[
{id:1,title:'Korrespondenz verstehen',count:6,time:'10 Min.'},
{id:2,title:'Information und Argumentation',count:6,time:'20 Min.'},
{id:3,title:'Anzeigen zuordnen',count:7,time:'10 Min.'},
{id:4,title:'Meinungen verstehen',count:7,time:'15 Min.'},
{id:5,title:'Anweisungen verstehen',count:4,time:'10 Min.'}
],tasks:[
...mk(1,'TEIL 1 · Blogeintrag: „Ein Garten für alle“\n\nSeit einem Jahr gibt es in unserem Viertel einen Gemeinschaftsgarten. Die Idee kam von einer Nachbarin, die ihren großen Garten nicht allein nutzen wollte. Heute arbeiten dort 18 Familien zusammen. Jede Familie hat ein kleines Beet, aber die Wege und Obstbäume gehören allen. Wir treffen uns jeden Samstagvormittag. Wer keine Zeit hat, kann auch unter der Woche gießen. Im Frühling haben wir Tomaten, Salat und Kräuter gepflanzt. Die Ernte teilen wir gerecht. Besonders schön finde ich, dass ältere und jüngere Nachbarn miteinander sprechen. Im Sommer organisieren wir ein kleines Gartenfest. Die Stadt bezahlt das Wasser, aber Werkzeuge kaufen wir selbst. Nächstes Jahr möchten wir eine Ecke für Kinder einrichten. Dafür suchen wir noch freiwillige Helfer.\n\nSind die Aussagen richtig oder falsch?',[
['Der Gemeinschaftsgarten wurde von einer Nachbarin vorgeschlagen.',['Richtig','Falsch'],0],
['Jede Familie darf den ganzen Garten allein benutzen.',['Richtig','Falsch'],1],
['Die Nachbarn treffen sich regelmäßig am Samstag.',['Richtig','Falsch'],0],
['Die Ernte wird unter den Familien geteilt.',['Richtig','Falsch'],0],
['Die Stadt bezahlt alle Gartengeräte.',['Richtig','Falsch'],1],
['Für den Kinderbereich werden noch Helfer gesucht.',['Richtig','Falsch'],0]
]),
...mk(2,'TEIL 2 · Zwei Pressetexte\n\nTEXT A – Fahrrad statt Auto\nIn Neustadt können Einwohner seit Mai Fahrräder an 25 Stationen ausleihen. Die erste halbe Stunde ist kostenlos. Danach kostet jede weitere Stunde zwei Euro. Die Räder können an jeder Station zurückgegeben werden. Besonders Berufstätige nutzen das Angebot für den Weg vom Bahnhof ins Büro. Die Stadt möchte damit den Autoverkehr reduzieren.\n\nTEXT B – Lernen in der Bibliothek\nDie Stadtbibliothek verlängert ab September ihre Öffnungszeiten. Von Montag bis Donnerstag bleibt sie bis 21 Uhr geöffnet. Besucher können dort Bücher lesen und kostenlos Gruppenräume reservieren. Ein Café gibt es weiterhin nicht. Dafür werden zweimal im Monat kostenlose Bewerbungstrainings angeboten.\n\nWähle a, b oder c.',[
['Worum geht es in Text A hauptsächlich?',['Um ein neues Fahrradverleihsystem','Um den Bau neuer Straßen','Um einen Fahrradwettbewerb'],0],
['Wie lange ist das Ausleihen kostenlos?',['Eine Stunde','Dreißig Minuten','Den ganzen Tag'],1],
['Was möchte die Stadt mit dem Angebot erreichen?',['Mehr Touristen anziehen','Den Autoverkehr verringern','Fahrräder verkaufen'],1],
['Wann ist die Bibliothek ab September länger geöffnet?',['Am Wochenende','Von Montag bis Donnerstag','Jeden Tag bis Mitternacht'],1],
['Was können Besucher kostenlos reservieren?',['Gruppenräume','Computer für zu Hause','Parkplätze'],0],
['Was bietet die Bibliothek zusätzlich an?',['Kochkurse','Bewerbungstrainings','Sprachreisen'],1]
]),
...mk(3,'TEIL 3 · Anzeigen A–H\n\nA · Sprachschule: Intensivkurse am Vormittag, Montag bis Freitag.\nB · Deutsch online: Interaktive Übungen und Videokurse, jederzeit von zu Hause.\nC · Abendakademie: Deutschkurse für Berufstätige, Dienstag und Donnerstag ab 19 Uhr.\nD · Lesewelt: Vereinfachte deutsche Romane und Kurzgeschichten für Lernende.\nE · Hörbuch-Shop: Deutsche Hörbücher zum Herunterladen und unterwegs hören.\nF · Sommerjob: Praktika in Hotels und Restaurants, Juni bis August, mit Sprachpraxis.\nG · Schreibwerkstatt: Briefe, Berichte und E-Mails schreiben und korrigieren lassen.\nH · Deutschland aktuell: Monatliches Magazin mit Nachrichten und Reportagen in einfacher Sprache.\n\nWelche Anzeige passt? Jede Anzeige nur einmal; für eine Situation gibt es keine passende Anzeige (0).',[
['Mira hat tagsüber keine Zeit und möchte nach der Arbeit einen Kurs besuchen.',['0','A','B','C','D','E','F','G','H'],3],
['Jonas möchte ohne festen Stundenplan am Computer lernen.',['0','A','B','C','D','E','F','G','H'],2],
['Elif sucht kurze Geschichten, die sprachlich nicht zu schwer sind.',['0','A','B','C','D','E','F','G','H'],4],
['Noah möchte auf dem Weg zur Arbeit deutsche Texte hören.',['0','A','B','C','D','E','F','G','H'],5],
['Sara möchte im Sommer in einem Hotel arbeiten und Deutsch üben.',['0','A','B','C','D','E','F','G','H'],6],
['Luis muss im Studium viele E-Mails und Berichte schreiben.',['0','A','B','C','D','E','F','G','H'],7],
['Amira möchte jeden Monat aktuelle Nachrichten aus Deutschland lesen.',['0','A','B','C','D','E','F','G','H'],8]
]),
...mk(4,'TEIL 4 · Leserkommentare: „Soll es ein Verbot von Einwegplastik geben?“\n\nLena: Ich bin klar dafür. Viele Menschen benutzen Plastiktüten nur wenige Minuten, danach landen sie im Müll.\n\nMarkus: Ein Verbot löst das Problem nicht. Die Geschäfte sollten lieber günstige Mehrwegalternativen anbieten.\n\nNora: Ich unterstütze ein Verbot, denn Flüsse und Meere werden durch Plastik stark belastet.\n\nDavid: Gegen ein Verbot. Manche Produkte lassen sich aus hygienischen Gründen noch nicht gut ersetzen.\n\nEmine: Ich finde ein Verbot sinnvoll. Wenn es keine Einwegprodukte mehr gibt, ändern die Menschen ihre Gewohnheiten.\n\nPaul: Die Politik sollte zuerst die Hersteller verpflichten, weniger Verpackung zu produzieren. Ein Verbot für Verbraucher ist unfair.\n\nSofia: Ja, Einwegplastik sollte verboten werden. Wir müssen auch an die kommenden Generationen denken.\n\nIst die Person für ein Verbot?',[
['Lena',['Ja','Nein'],0],['Markus',['Ja','Nein'],1],['Nora',['Ja','Nein'],0],['David',['Ja','Nein'],1],['Emine',['Ja','Nein'],0],['Paul',['Ja','Nein'],1],['Sofia',['Ja','Nein'],0]
]),
...mk(5,'TEIL 5 · Hausordnung eines Bildungszentrums\n\nFahrräder müssen im Fahrradkeller abgestellt und abgeschlossen werden. In den Unterrichtsräumen dürfen keine Speisen gegessen werden; Getränke in geschlossenen Flaschen sind erlaubt. Nach dem Unterricht müssen alle Teilnehmenden ihre Plätze aufräumen. Schließfächer können kostenlos genutzt werden; bei Verlust des Schlüssels kostet ein Ersatz 15 Euro. Alkohol und Rauchen sind auf dem gesamten Gelände verboten. Ausnahmen vom Alkoholverbot kann nur die Leitung schriftlich genehmigen. Besucher melden sich zuerst am Empfang.\n\nWähle a, b oder c.',[
['Wo müssen Fahrräder abgestellt werden?',['Im Fahrradkeller','Vor dem Haupteingang','Im Unterrichtsraum'],0],
['Was müssen Teilnehmende nach dem Unterricht tun?',['Die Fenster streichen','Ihre Plätze aufräumen','Die Bücher mitnehmen'],1],
['Was kostet ein Ersatzschlüssel?',['5 Euro','15 Euro','50 Euro'],1],
['Wer kann eine Ausnahme vom Alkoholverbot genehmigen?',['Jede Lehrkraft','Der Empfang','Die Leitung schriftlich'],2]
])
]},
Hören:{minutes:40,parts:[
{id:1,title:'Kurze Ansagen und Durchsagen',count:10,time:'ca. 10 Min. · 5 Texte, je zweimal'},
{id:2,title:'Information als Zuhörer',count:5,time:'ca. 5 Min. · einmal'},
{id:3,title:'Gespräch verstehen',count:7,time:'ca. 7 Min. · einmal'},
{id:4,title:'Radiodiskussion zuordnen',count:8,time:'ca. 8 Min. · zweimal'}
],tasks:[
...mk(1,'TEIL 1 · TEXT 1 · Nachricht einer Arztpraxis. Höre den Text und beantworte zwei Fragen.',[
['Der Termin von Frau Berger wird verschoben.',['Richtig','Falsch'],0,{audio:audio.h11}],
['Frau Berger soll ihre Versichertenkarte mitbringen.',['Richtig','Falsch'],0,{audio:audio.h11}]
]),
...mk(1,'TEIL 1 · TEXT 2 · Nachricht einer Versicherung. Höre den Text und beantworte zwei Fragen.',[
['Herr König informiert über neue Versicherungspreise.',['Richtig','Falsch'],1,{audio:audio.h12}],
['Herr König benötigt noch ein Dokument.',['Richtig','Falsch'],0,{audio:audio.h12}]
]),
...mk(1,'TEIL 1 · TEXT 3 · Verkehrsmeldung. Höre den Text und beantworte zwei Fragen.',[
['Die Sendung gibt Veranstaltungstipps für die Stadt.',['Richtig','Falsch'],0,{audio:audio.h13}],
['Der Stau auf der Autobahn ist durch einen Unfall entstanden.',['Richtig','Falsch'],0,{audio:audio.h13}]
]),
...mk(1,'TEIL 1 · TEXT 4 · Durchsage am Bahnhof. Höre den Text und beantworte zwei Fragen.',[
['Die Reisegruppe soll am Gleis 6 warten.',['Richtig','Falsch'],1,{audio:audio.h14}],
['Welcher Zug fällt aus?',['Der Zug nach Basel','Der Zug über Freiburg','Der Regionalzug nach Stuttgart'],1,{audio:audio.h14}]
]),
...mk(1,'TEIL 1 · TEXT 5 · Wetterbericht. Höre den Text und beantworte zwei Fragen.',[
['Das Wetter im Westen wird in der Nacht besonders schlecht.',['Richtig','Falsch'],1,{audio:audio.h15}],
['Welche Wetterlage wird für den Osten angekündigt?',['Schnee und Frost','Gewitter und Sturmböen','Sonnenschein den ganzen Tag'],1,{audio:audio.h15}]
]),
...mk(2,'TEIL 2 · Führung durch das Stadtmuseum. Du hörst einen Museumsführer. Der Text wird einmal abgespielt. Wähle a, b oder c.',[
['Warum ist es heute im Museum relativ ruhig?',['Weil das Wetter schön ist','Weil das Museum renoviert wird','Weil eine Ausstellung geschlossen ist'],0,{audio:audio.h2}],
['Welche Ausstellung besucht die Gruppe zuerst?',['Die Fotoausstellung','Die Hauptausstellung','Die Musiksammlung'],1,{audio:audio.h2}],
['Wo trifft sich die Gruppe um 16 Uhr?',['Am Eingang','An der Garderobe','Im zweiten Stock'],0,{audio:audio.h2}],
['Womit beschäftigt sich die Hauptausstellung?',['Mit moderner Fotografie','Mit der Stadtgeschichte','Mit Musik aus aller Welt'],1,{audio:audio.h2}],
['Was empfiehlt der Museumsführer nach dem Besuch?',['Einen Biergarten im Park','Ein Restaurant im Museum','Eine weitere Führung'],0,{audio:audio.h2}]
]),
...mk(3,'TEIL 3 · Gespräch an einer Bushaltestelle. Florian und Miriam sprechen über ein Wochenende. Höre das Gespräch und entscheide richtig oder falsch.',[
['Miriam war am Samstag auf einer Hochzeit.',['Richtig','Falsch'],1,{audio:audio.h3}],
['Miriam wollte zuerst schwimmen gehen.',['Richtig','Falsch'],0,{audio:audio.h3}],
['Das Wasser im See war sehr warm.',['Richtig','Falsch'],1,{audio:audio.h3}],
['Miriam und ihre Schwester sind Rad gefahren.',['Richtig','Falsch'],0,{audio:audio.h3}],
['Das Essen im Restaurant war teuer.',['Richtig','Falsch'],1,{audio:audio.h3}],
['Am Sonntag hat Miriam für eine Prüfung gelernt.',['Richtig','Falsch'],0,{audio:audio.h3}],
['Miriam hat die Prüfung nicht bestanden.',['Richtig','Falsch'],1,{audio:audio.h3}]
]),
...mk(4,'TEIL 4 · Radiodiskussion: „Sollten Innenstädte autofrei werden?“ Ordne jede Aussage der Person zu. Höre die Diskussion zweimal.',[
['Parkplätze sind für Menschen mit eingeschränkter Mobilität wichtig.',['Moderator','Frau Keller','Herr Braun'],2,{audio:audio.h4}],
['Weniger Autos verbessern die Luftqualität.',['Moderator','Frau Keller','Herr Braun'],1,{audio:audio.h4}],
['Viele Geschäfte sind auf Autofahrer angewiesen.',['Moderator','Frau Keller','Herr Braun'],2,{audio:audio.h4}],
['Busse und Bahnen sollten häufiger fahren.',['Moderator','Frau Keller','Herr Braun'],1,{audio:audio.h4}],
['Auf dem Land ist der öffentliche Verkehr oft nicht ausreichend.',['Moderator','Frau Keller','Herr Braun'],2,{audio:audio.h4}],
['Lieferfahrzeuge sollten feste Zeitfenster bekommen.',['Moderator','Frau Keller','Herr Braun'],1,{audio:audio.h4}],
['Kleine Betriebe brauchen flexible Regeln für Lieferungen.',['Moderator','Frau Keller','Herr Braun'],2,{audio:audio.h4}],
['Ein Test in einzelnen Straßen könnte ein guter Anfang sein.',['Moderator','Frau Keller','Herr Braun'],0,{audio:audio.h4}]
])
]},
Schreiben:{minutes:60,parts:[
{id:1,title:'Persönliche E-Mail',count:1,time:'20 Min.'},
{id:2,title:'Meinung äußern',count:1,time:'25 Min.'},
{id:3,title:'Formelle E-Mail',count:1,time:'15 Min.'}
],tasks:[
{part:1,writing:true,minWords:60,q:'TEIL 1 · Persönliche Mitteilung (ca. 80 Wörter)\nEine Freundin konnte wegen einer Krankheit nicht zu deiner Geburtstagsfeier kommen. Schreibe ihr eine E-Mail.\n\n- Beschreibe, wie die Feier war.\n- Erkläre, welches Geschenk dir besonders gefallen hat und warum.\n- Schlage ein Treffen vor.\n\nAchte auf Anrede, Einleitung, alle drei Inhaltspunkte und einen passenden Schluss.',prompt:'Bewerte diese Goethe-B1-E-Mail anhand Aufgabenerfüllung, Kohärenz, Wortschatz und Strukturen. Berücksichtige die drei Leitpunkte und ca. 80 Wörter. Gib score 1-10, gute Punkte, konkrete Korrekturen und kurze Erklärung auf Indonesisch.'},
{part:2,writing:true,minWords:60,q:'TEIL 2 · Persönliche Meinung (ca. 80 Wörter)\nThema: „Sollten Jugendliche neben der Schule arbeiten?“\n\nSchreibe einen Diskussionsbeitrag. Äußere deine Meinung, nenne Gründe und Beispiele und gehe auf Vor- und Nachteile ein.',prompt:'Bewerte diesen Goethe-B1-Diskussionsbeitrag nach Inhalt/Aufgabenerfüllung, Kohärenz, Wortschatz und Grammatik. Berücksichtige ca. 80 Wörter, klare Meinung, Gründe und Beispiele. Gib score 1-10, gute Punkte, konkrete Korrekturen und Erklärung auf Indonesisch.'},
{part:3,writing:true,minWords:25,q:'TEIL 3 · Formelle Mitteilung (ca. 40 Wörter)\nDu hast einen Termin mit deiner Deutschlehrerin, Frau Neumann, kannst aber nicht kommen. Schreibe eine E-Mail.\n\n- Entschuldige dich höflich.\n- Erkläre kurz den Grund.\n- Bitte um einen neuen Termin.\n\nVergiss Anrede und Grußformel nicht.',prompt:'Bewerte diese kurze formelle Goethe-B1-E-Mail nach Aufgabenerfüllung, Höflichkeit, Wortschatz und Grammatik. Berücksichtige ca. 40 Wörter und alle drei Punkte. Gib score 1-10, gute Punkte, konkrete Korrekturen und Erklärung auf Indonesisch.'}
]},
Sprechen:{minutes:15,parts:[
{id:1,title:'Gemeinsam etwas planen',count:1,time:'ca. 3 Min.'},
{id:2,title:'Ein Thema präsentieren',count:1,time:'ca. 3 Min.'},
{id:3,title:'Auf Präsentationen reagieren',count:1,time:'ca. 2 Min.'}
],tasks:[
{part:1,speaking:true,sec:90,q:'TEIL 1 · Gemeinsam etwas planen (ca. 3 Minuten)\nEin Teilnehmer aus eurem Deutschkurs zieht nächste Woche in eine neue Wohnung. Ihr möchtet ihm helfen. Plant gemeinsam:\n\n- Wann könnt ihr helfen?\n- Wie kommt ihr zur neuen Wohnung?\n- Welche Dinge könnt ihr mitbringen?\n- Wer übernimmt welche Aufgabe?\n\nReagiere auf Vorschläge deines KI-Partners, mache eigene Vorschläge und trefft eine gemeinsame Entscheidung.',prompt:'Simuliere Goethe B1 Sprechen Teil 1. Du bist der Prüfungspartner. Plane mit dem Kandidaten einen Umzug. Reagiere natürlich auf Vorschläge, mache eigene Vorschläge und frage nach seiner Meinung. Bewerte seine mündliche Leistung B1.'},
{part:2,speaking:true,sec:180,q:'TEIL 2 · Ein Thema präsentieren (ca. 3 Minuten)\nWähle EIN Thema:\nA) Sollten Kinder mehr Zeit draußen verbringen?\nB) Ist es besser, in einer Großstadt oder auf dem Land zu leben?\n\nBaue deine Präsentation mit fünf Schritten auf:\n1. Thema vorstellen und Gliederung nennen.\n2. Eigene Erfahrung oder Situation beschreiben.\n3. Situation im Heimatland mit Beispielen erklären.\n4. Vor- und Nachteile nennen und eigene Meinung begründen.\n5. Präsentation beenden und dich bedanken.\n\nDrücke „Aufnahme“ und sprich möglichst frei. Danach stellt dein Partner eine Rückfrage.',prompt:'Simuliere Goethe B1 Sprechen Teil 2. Höre die Präsentation des Kandidaten, gib kurzes positives und konstruktives Feedback und stelle eine passende Rückfrage auf Deutsch B1. Bewerte Struktur, Aufgabenerfüllung, Wortschatz und Grammatik.'},
{part:3,speaking:true,sec:90,q:'TEIL 3 · Über Präsentationen sprechen (ca. 2 Minuten)\nDein Partner hat ein Thema präsentiert. Reagiere auf seine Präsentation:\n\n- Sage, was dir gefallen oder was du Neues erfahren hast.\n- Stelle eine passende Frage.\n- Beantworte anschließend die Frage deines Partners und reagiere höflich.\n\nDein KI-Partner beginnt mit einer kurzen Präsentation, auf die du reagieren sollst.',prompt:'Simuliere Goethe B1 Sprechen Teil 3. Gib zuerst eine kurze Mini-Präsentation (2-3 Sätze) zu einem Alltagsthema und fordere den Kandidaten zu Feedback und einer Frage auf. Reagiere danach auf seine Antwort. Bewerte die Interaktion.'}
]}
};
