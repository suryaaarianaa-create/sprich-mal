/* Goethe B1 Wortschatz: themed words, search, learning cards and quiz. */
(function(){
'use strict';
const raw=[
['Arbeit & Beruf','die Bewerbung','die Bewerbungen','lamaran kerja','Ich schreibe heute eine Bewerbung.'],
['Arbeit & Beruf','der Lebenslauf','die Lebensläufe','CV / riwayat hidup','Meinen Lebenslauf habe ich aktualisiert.'],
['Arbeit & Beruf','das Vorstellungsgespräch','die Vorstellungsgespräche','wawancara kerja','Morgen habe ich ein Vorstellungsgespräch.'],
['Arbeit & Beruf','die Erfahrung','die Erfahrungen','pengalaman','Ich habe Erfahrung im Verkauf.'],
['Arbeit & Beruf','die Ausbildung','die Ausbildungen','pendidikan vokasi','Nach der Schule möchte ich eine Ausbildung machen.'],
['Arbeit & Beruf','die Verantwortung','—','tanggung jawab','In diesem Beruf trägt man viel Verantwortung.'],
['Arbeit & Beruf','die Voraussetzung','die Voraussetzungen','persyaratan','Gute Deutschkenntnisse sind eine wichtige Voraussetzung.'],
['Arbeit & Beruf','sich bewerben um (+ Akk.)','—','melamar (untuk)','Ich bewerbe mich um eine Stelle.'],
['Arbeit & Beruf','kündigen','—','mengundurkan diri / memutus kontrak','Er möchte seinen Job kündigen.'],
['Arbeit & Beruf','die Teilzeit','—','kerja paruh waktu','Viele Eltern arbeiten in Teilzeit.'],
['Wohnen & Alltag','die Unterkunft','die Unterkünfte','tempat tinggal / akomodasi','Wir suchen eine günstige Unterkunft.'],
['Wohnen & Alltag','die Miete','die Mieten','uang sewa','Die Miete ist in der Stadt sehr hoch.'],
['Wohnen & Alltag','der Umzug','die Umzüge','pindahan','Unser Umzug findet am Samstag statt.'],
['Wohnen & Alltag','der Vermieter','die Vermieter','pemilik / tuan rumah','Der Vermieter repariert die Heizung.'],
['Wohnen & Alltag','die Nebenkosten (Pl.)','—','biaya tambahan tempat tinggal','Die Nebenkosten sind nicht in der Miete enthalten.'],
['Wohnen & Alltag','die Umgebung','die Umgebungen','lingkungan sekitar','Die Umgebung ist ruhig und grün.'],
['Wohnen & Alltag','sich wohlfühlen','—','merasa nyaman','In meinem neuen Zimmer fühle ich mich wohl.'],
['Wohnen & Alltag','die Hausordnung','die Hausordnungen','tata tertib gedung','Bitte beachten Sie die Hausordnung.'],
['Gesundheit','die Untersuchung','die Untersuchungen','pemeriksaan','Die Untersuchung dauert nur zehn Minuten.'],
['Gesundheit','die Behandlung','die Behandlungen','perawatan / pengobatan','Die Behandlung beginnt nächste Woche.'],
['Gesundheit','die Versicherung','die Versicherungen','asuransi','Hast du eine Krankenversicherung?'],
['Gesundheit','die Beschwerden (Pl.)','—','keluhan / gejala','Bei starken Beschwerden sollten Sie zum Arzt gehen.'],
['Gesundheit','sich erholen','—','memulihkan diri / beristirahat','Nach der Operation muss sie sich erholen.'],
['Gesundheit','die Ernährung','—','pola makan / nutrisi','Eine gesunde Ernährung ist wichtig.'],
['Gesundheit','vermeiden','—','menghindari','Man sollte zu viel Zucker vermeiden.'],
['Gesundheit','die Sprechstunde','die Sprechstunden','jam konsultasi dokter','Die Sprechstunde beginnt um acht Uhr.'],
['Umwelt & Natur','die Umwelt','—','lingkungan','Wir müssen die Umwelt schützen.'],
['Umwelt & Natur','die Verschmutzung','die Verschmutzungen','pencemaran','Die Verschmutzung der Flüsse ist ein Problem.'],
['Umwelt & Natur','der Abfall','die Abfälle','sampah / limbah','Bitte trennen Sie den Abfall.'],
['Umwelt & Natur','die Nachhaltigkeit','—','keberlanjutan','Nachhaltigkeit spielt eine große Rolle.'],
['Umwelt & Natur','verbrauchen','—','mengonsumsi / menggunakan','Wir sollten weniger Energie verbrauchen.'],
['Umwelt & Natur','die Maßnahme','die Maßnahmen','langkah / tindakan','Die Stadt plant neue Maßnahmen.'],
['Umwelt & Natur','erneuerbare Energie','erneuerbare Energien','energi terbarukan','Solarenergie ist eine erneuerbare Energie.'],
['Umwelt & Natur','wiederverwenden','—','menggunakan kembali','Viele Verpackungen kann man wiederverwenden.'],
['Reisen & Verkehr','die Verspätung','die Verspätungen','keterlambatan','Wegen einer Verspätung verpasse ich den Zug.'],
['Reisen & Verkehr','die Verbindung','die Verbindungen','koneksi / rute transportasi','Welche Verbindung ist am schnellsten?'],
['Reisen & Verkehr','umsteigen','—','berganti kendaraan','In Köln müssen wir umsteigen.'],
['Reisen & Verkehr','die Fahrkarte','die Fahrkarten','tiket perjalanan','Die Fahrkarte können Sie online kaufen.'],
['Reisen & Verkehr','die Sehenswürdigkeit','die Sehenswürdigkeiten','tempat wisata','Das Schloss ist eine bekannte Sehenswürdigkeit.'],
['Reisen & Verkehr','die Buchung','die Buchungen','pemesanan','Ihre Buchung ist bestätigt.'],
['Reisen & Verkehr','sich verspäten','—','terlambat','Der Bus hat sich um zwanzig Minuten verspätet.'],
['Reisen & Verkehr','die Ermäßigung','die Ermäßigungen','potongan harga','Studenten bekommen eine Ermäßigung.'],
['Medien & Technik','die Nachricht','die Nachrichten','berita / pesan','Ich habe eine wichtige Nachricht erhalten.'],
['Medien & Technik','die Anzeige','die Anzeigen','iklan / pengumuman','Ich habe die Anzeige im Internet gelesen.'],
['Medien & Technik','die Datei','die Dateien','berkas digital','Bitte schicken Sie mir die Datei.'],
['Medien & Technik','herunterladen','—','mengunduh','Du kannst die App kostenlos herunterladen.'],
['Medien & Technik','die Quelle','die Quellen','sumber informasi','Prüfen Sie immer die Quelle einer Nachricht.'],
['Medien & Technik','veröffentlichen','—','menerbitkan / memublikasikan','Die Zeitung veröffentlicht den Artikel morgen.'],
['Medien & Technik','soziale Medien (Pl.)','—','media sosial','Viele Menschen nutzen soziale Medien.'],
['Medien & Technik','zuverlässig','—','dapat diandalkan','Diese Webseite ist zuverlässig.'],
['Bildung & Lernen','die Prüfung','die Prüfungen','ujian','Ich bereite mich auf die Prüfung vor.'],
['Bildung & Lernen','die Fähigkeit','die Fähigkeiten','kemampuan','Teamarbeit ist eine wichtige Fähigkeit.'],
['Bildung & Lernen','die Kenntnisse (Pl.)','—','pengetahuan / penguasaan','Für den Kurs braucht man gute Deutschkenntnisse.'],
['Bildung & Lernen','die Weiterbildung','die Weiterbildungen','pendidikan lanjutan','Mein Chef unterstützt meine Weiterbildung.'],
['Bildung & Lernen','die Teilnahme','—','keikutsertaan','Die Teilnahme am Kurs ist kostenlos.'],
['Bildung & Lernen','die Rückmeldung','die Rückmeldungen','umpan balik','Vielen Dank für Ihre schnelle Rückmeldung.'],
['Bildung & Lernen','sich vorbereiten auf (+ Akk.)','—','mempersiapkan diri untuk','Ich bereite mich auf die B1-Prüfung vor.'],
['Bildung & Lernen','der Unterricht','—','pelajaran / pengajaran','Der Unterricht fällt heute aus.'],
['Gesellschaft & Beziehungen','die Beziehung','die Beziehungen','hubungan','Eine gute Beziehung braucht Vertrauen.'],
['Gesellschaft & Beziehungen','die Veranstaltung','die Veranstaltungen','acara','Die Veranstaltung beginnt um 18 Uhr.'],
['Gesellschaft & Beziehungen','die Einladung','die Einladungen','undangan','Vielen Dank für die Einladung.'],
['Gesellschaft & Beziehungen','die Unterstützung','—','dukungan','Danke für deine Unterstützung.'],
['Gesellschaft & Beziehungen','die Entscheidung','die Entscheidungen','keputusan','Das war eine schwierige Entscheidung.'],
['Gesellschaft & Beziehungen','die Meinung','die Meinungen','pendapat','Meiner Meinung nach ist das eine gute Idee.'],
['Gesellschaft & Beziehungen','zustimmen','—','setuju','Ich stimme deinem Vorschlag zu.'],
['Gesellschaft & Beziehungen','ablehnen','—','menolak','Sie hat das Angebot höflich abgelehnt.'],
['Gesellschaft & Beziehungen','sich beschweren über (+ Akk.)','—','mengeluh tentang','Der Kunde beschwert sich über den Service.'],
['Gesellschaft & Beziehungen','der Vorschlag','die Vorschläge','usulan','Ich finde deinen Vorschlag sehr interessant.'],
['Präsentation & Prüfung','Zuerst möchte ich über … sprechen.','—','Pertama saya ingin berbicara tentang …','Zuerst möchte ich über das Thema Umwelt sprechen.'],
['Präsentation & Prüfung','In meiner Präsentation geht es um …','—','Presentasi saya membahas tentang …','In meiner Präsentation geht es um gesunde Ernährung.'],
['Präsentation & Prüfung','Das Thema meiner Präsentation ist …','—','Tema presentasi saya adalah …','Das Thema meiner Präsentation ist „Arbeiten im Homeoffice“.'],
['Präsentation & Prüfung','Ich habe dieses Thema gewählt, weil …','—','Saya memilih tema ini karena …','Ich habe dieses Thema gewählt, weil es sehr aktuell ist.'],
['Präsentation & Prüfung','Zunächst','—','pertama-tama','Zunächst erkläre ich die wichtigsten Begriffe.'],
['Präsentation & Prüfung','Danach','—','setelah itu','Danach möchte ich ein Beispiel nennen.'],
['Präsentation & Prüfung','Anschließend','—','selanjutnya','Anschließend spreche ich über die Nachteile.'],
['Präsentation & Prüfung','Zum Schluss','—','sebagai penutup','Zum Schluss fasse ich meine Meinung zusammen.'],
['Präsentation & Prüfung','Meiner Ansicht nach …','—','menurut pandangan saya …','Meiner Ansicht nach sollten Kinder mehr Sport machen.'],
['Präsentation & Prüfung','Ich bin davon überzeugt, dass …','—','saya yakin bahwa …','Ich bin davon überzeugt, dass Sprachenlernen wichtig ist.'],
['Präsentation & Prüfung','Ein Vorteil ist, dass …','—','salah satu kelebihannya adalah …','Ein Vorteil ist, dass man Zeit sparen kann.'],
['Präsentation & Prüfung','Ein Nachteil besteht darin, dass …','—','salah satu kekurangannya adalah …','Ein Nachteil besteht darin, dass man weniger Kontakt hat.'],
['Präsentation & Prüfung','Einerseits … andererseits …','—','di satu sisi … di sisi lain …','Einerseits ist das praktisch, andererseits kostet es viel Geld.'],
['Präsentation & Prüfung','Im Vergleich zu …','—','dibandingkan dengan …','Im Vergleich zu früher nutzen wir mehr digitale Medien.'],
['Präsentation & Prüfung','Im Gegensatz dazu …','—','sebaliknya / berbeda dengan itu …','Im Gegensatz dazu ist das Leben auf dem Land ruhiger.'],
['Präsentation & Prüfung','Aus diesem Grund …','—','karena alasan ini …','Aus diesem Grund fahre ich lieber mit dem Bus.'],
['Präsentation & Prüfung','Deshalb / Daher','—','oleh karena itu','Es regnet. Deshalb bleiben wir heute zu Hause.'],
['Präsentation & Prüfung','Zum Beispiel','—','sebagai contoh','Zum Beispiel kann man online einen Sprachkurs machen.'],
['Präsentation & Prüfung','Außerdem','—','selain itu','Außerdem ist Bewegung gut für die Gesundheit.'],
['Präsentation & Prüfung','Allerdings','—','akan tetapi','Das Angebot ist gut, allerdings ist es ziemlich teuer.'],
['Präsentation & Prüfung','Obwohl …','—','meskipun …','Obwohl ich müde bin, lerne ich noch eine Stunde.'],
['Präsentation & Prüfung','Während …','—','sementara / selama …','Während manche gern reisen, bleiben andere lieber zu Hause.'],
['Präsentation & Prüfung','Zusammenfassend kann man sagen, dass …','—','secara ringkas dapat dikatakan bahwa …','Zusammenfassend kann man sagen, dass Sport wichtig ist.'],
['Präsentation & Prüfung','Damit bin ich am Ende meiner Präsentation.','—','demikian akhir presentasi saya.','Damit bin ich am Ende meiner Präsentation.'],
['Präsentation & Prüfung','Vielen Dank für Ihre Aufmerksamkeit.','—','terima kasih atas perhatian Anda.','Vielen Dank für Ihre Aufmerksamkeit.'],
['Präsentation & Prüfung','Haben Sie noch Fragen?','—','Apakah Anda masih punya pertanyaan?','Haben Sie noch Fragen zu meinem Thema?'],
['Präsentation & Prüfung','Könnten Sie die Frage bitte wiederholen?','—','Bisakah Anda mengulangi pertanyaannya?','Entschuldigung, könnten Sie die Frage bitte wiederholen?'],
['Präsentation & Prüfung','Wenn ich Sie richtig verstanden habe, …','—','Jika saya memahami Anda dengan benar, …','Wenn ich Sie richtig verstanden habe, fragen Sie nach den Kosten.'],
['Präsentation & Prüfung','Dazu kann ich sagen, dass …','—','Mengenai hal itu saya bisa mengatakan bahwa …','Dazu kann ich sagen, dass es verschiedene Möglichkeiten gibt.'],
['Präsentation & Prüfung','Ich stimme Ihnen teilweise zu.','—','Saya sebagian setuju dengan Anda.','Ich stimme Ihnen teilweise zu, aber es gibt auch Nachteile.'],
['Präsentation & Prüfung','Da bin ich anderer Meinung.','—','Saya memiliki pendapat berbeda tentang itu.','Da bin ich anderer Meinung, weil die Kosten zu hoch sind.'],
['Präsentation & Prüfung','Könnten Sie ein Beispiel nennen?','—','Bisakah Anda memberikan contoh?','Könnten Sie bitte ein Beispiel nennen?'],
['Präsentation & Prüfung','Ich möchte noch hinzufügen, dass …','—','Saya ingin menambahkan bahwa …','Ich möchte noch hinzufügen, dass die Umwelt geschützt werden muss.'],
['Präsentation & Prüfung','Das hängt davon ab, …','—','Itu tergantung pada …','Das hängt davon ab, wie viel Zeit man hat.'],
['Präsentation & Prüfung','Der wichtigste Punkt ist, dass …','—','Poin terpenting adalah …','Der wichtigste Punkt ist, dass alle mitmachen.'],
['Alltag & Gespräche','Entschuldigung, könnten Sie mir helfen?','—','Permisi, bisakah Anda membantu saya?','Entschuldigung, könnten Sie mir mit diesem Formular helfen?'],
['Alltag & Gespräche','Könnten Sie mir bitte sagen, …?','—','Bisakah Anda memberi tahu saya …?','Könnten Sie mir bitte sagen, wo der Bahnhof ist?'],
['Alltag & Gespräche','Ich hätte gern …','—','Saya ingin … (sopan)','Ich hätte gern einen Kaffee und ein Stück Kuchen.'],
['Alltag & Gespräche','Das macht zusammen …','—','Total semuanya menjadi …','Das macht zusammen zwölf Euro fünfzig.'],
['Alltag & Gespräche','Kann ich mit Karte bezahlen?','—','Bisakah saya membayar dengan kartu?','Kann ich hier mit Karte bezahlen?'],
['Alltag & Gespräche','der Kassenbon','die Kassenbons','struk belanja','Könnte ich bitte den Kassenbon bekommen?'],
['Alltag & Gespräche','die Rückgabe','die Rückgaben','pengembalian barang','Eine Rückgabe ist innerhalb von vierzehn Tagen möglich.'],
['Alltag & Gespräche','umtauschen','—','menukar barang','Kann ich diese Jacke umtauschen?'],
['Alltag & Gespräche','ausverkauft','—','habis terjual','Das Produkt ist leider ausverkauft.'],
['Alltag & Gespräche','die Öffnungszeiten (Pl.)','—','jam operasional','Wie sind Ihre Öffnungszeiten am Samstag?'],
['Alltag & Gespräche','einen Termin vereinbaren','—','membuat janji temu','Ich möchte einen Termin beim Zahnarzt vereinbaren.'],
['Alltag & Gespräche','den Termin verschieben','—','mengubah jadwal janji','Können wir den Termin auf Montag verschieben?'],
['Alltag & Gespräche','absagen','—','membatalkan','Leider muss ich unseren Termin absagen.'],
['Alltag & Gespräche','Bescheid geben','—','memberi kabar','Bitte gib mir morgen Bescheid.'],
['Alltag & Gespräche','Bescheid wissen','—','mengetahui / mendapat informasi','Ich weiß noch nicht Bescheid.'],
['Alltag & Gespräche','sich entschuldigen für (+ Akk.)','—','meminta maaf atas','Ich möchte mich für die Verspätung entschuldigen.'],
['Alltag & Gespräche','Das ist mir leider nicht möglich.','—','Sayangnya itu tidak memungkinkan bagi saya.','Am Freitag kann ich leider nicht. Das ist mir nicht möglich.'],
['Alltag & Gespräche','Kein Problem, gern.','—','Tidak masalah, dengan senang hati.','Kein Problem, gern helfe ich dir.'],
['Alltag & Gespräche','Es tut mir leid.','—','Saya minta maaf / turut prihatin.','Es tut mir leid, dass du krank bist.'],
['Alltag & Gespräche','Ich bin damit einverstanden.','—','Saya setuju dengan itu.','Ich bin mit Ihrem Vorschlag einverstanden.'],
['Alltag & Gespräche','Das kommt darauf an.','—','Itu tergantung.','Das kommt darauf an, wie das Wetter wird.'],
['Alltag & Gespräche','die Nachricht hinterlassen','—','meninggalkan pesan','Kann ich eine Nachricht hinterlassen?'],
['Alltag & Gespräche','zur Verfügung stehen','—','tersedia','Der Kundenservice steht Ihnen jederzeit zur Verfügung.'],
['Alltag & Gespräche','die Reparatur','die Reparaturen','perbaikan','Die Reparatur meiner Waschmaschine dauert zwei Tage.'],
['Alltag & Gespräche','kaputtgehen','—','rusak','Mein Handy ist gestern kaputtgegangen.'],
['Alltag & Gespräche','der Notfall','die Notfälle','keadaan darurat','Im Notfall rufen Sie bitte die 112 an.'],
['Alltag & Gespräche','die Rechnung','die Rechnungen','tagihan','Könnten Sie mir bitte die Rechnung bringen?'],
['Alltag & Gespräche','die Überweisung','die Überweisungen','transfer bank / rujukan','Die Überweisung ist heute angekommen.'],
['Alltag & Gespräche','Geld abheben','—','menarik uang tunai','Ich muss noch Geld am Automaten abheben.'],
['Alltag & Gespräche','die Durchsage','die Durchsagen','pengumuman (suara)','Bitte achten Sie auf die Durchsagen am Bahnhof.'],
['Alltag & Gespräche','sich anmelden für (+ Akk.)','—','mendaftar untuk','Ich möchte mich für den Deutschkurs anmelden.'],
['Alltag & Gespräche','die Anmeldung','die Anmeldungen','pendaftaran','Die Anmeldung ist bis Freitag möglich.'],
['Alltag & Gespräche','die Bescheinigung','die Bescheinigungen','surat keterangan','Für den Antrag brauche ich eine Bescheinigung.'],
['Alltag & Gespräche','der Nachbar','die Nachbarn','tetangga laki-laki','Mein Nachbar hilft mir oft.'],
['Alltag & Gespräche','die Nachbarschaft','die Nachbarschaften','lingkungan / komunitas tetangga','In unserer Nachbarschaft kennt jeder jeden.'],
['Alltag & Gespräche','sich kümmern um (+ Akk.)','—','mengurus / merawat','Ich kümmere mich heute um die Kinder.'],
['Alltag & Gespräche','erledigen','—','menyelesaikan urusan/tugas','Ich muss heute noch einige Aufgaben erledigen.'],
['Alltag & Gespräche','die Gelegenheit','die Gelegenheiten','kesempatan','Vielen Dank für die Gelegenheit.']
];
const words=raw.map((r,i)=>({id:i,topic:r[0],word:r[1],plural:r[2],meaning:r[3],example:r[4]}));
const KEY='sprichmal_b1_vocab_v1', $=id=>document.getElementById(id);
if(raw.some(r=>!Array.isArray(r)||r.length!==5||r.some(v=>typeof v!=='string')))throw new Error('Data Wortschatz B1 tidak valid: setiap kata harus memiliki 5 kolom.');
let topic='Alle Themen',query='',index=0,back=false,quiz=null;
function read(){try{const d=JSON.parse(localStorage.getItem(KEY)||'{}');return {known:Array.isArray(d.known)?d.known:[],reviewed:Array.isArray(d.reviewed)?d.reviewed:[],quiz:Array.isArray(d.quiz)?d.quiz:[]}}catch(e){return {known:[],reviewed:[],quiz:[]}}}
function save(d){try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function filtered(){return words.filter(w=>(topic==='Alle Themen'||w.topic===topic)&&(!query||[w.word,w.meaning,w.example,w.topic].join(' ').toLowerCase().includes(query.toLowerCase())))}
function mount(){
 const root=$('b1vocab-root');if(!root||root.dataset.ready)return;root.dataset.ready='1';
 root.innerHTML='<div class="vocab-stats"><div><b id="vTotal">'+words.length+'</b><small>Kosakata</small></div><div><b id="vKnownCount">0</b><small>Dikuasai</small></div><div><b id="vPercent">0%</b><small>Progress</small></div></div><section class="vocab-recap card" aria-live="polite"><b>📊 Rekap belajar</b><div class="vocab-recap-top"><span id="vReviewedCount">0 diulang</span><span id="vQuizBest">Kuis: belum ada</span></div><div id="vTopicRecap" class="vocab-topic-recap"></div><div id="vQuizHistory" class="vocab-quiz-history">Belum ada hasil kuis.</div></section><div class="vocab-controls"><input id="vSearch" placeholder="Cari kata atau arti…" aria-label="Cari kosakata"><select id="vTopic" aria-label="Pilih tema"></select></div><div class="vocab-modes"><button id="vLearn" aria-pressed="true">📖 Belajar</button><button id="vQuiz">🧠 Kuis B1</button></div><div id="vLearnPanel"><div class="vocab-card" id="vCard" role="button" tabindex="0"><div class="vocab-count" id="vCount"></div><div class="vocab-word" id="vWord"></div><div class="vocab-meta" id="vMeta"></div><div class="vocab-reveal" id="vReveal" hidden></div><small id="vTap">Ketuk kartu untuk melihat arti dan contoh</small></div><div class="vocab-actions"><button id="vPrev">← Sebelumnya</button><button id="vFlip" class="primary">Lihat arti</button><button id="vNext">Berikutnya →</button></div><div class="v-actions-two"><button id="vKnown">✓ Sudah hafal</button><button id="vAgain">↻ Ulangi lagi</button></div><div class="vocab-note" id="vStatus"></div></div><div id="vQuizPanel" hidden><div class="card"><b id="vQuestion">Pilih arti yang benar</b><div id="vOptions" class="vocab-options"></div><div id="vQuizFeedback"></div><button id="vNextQuestion" class="primary" style="width:100%;margin-top:10px" hidden>Soal berikutnya</button></div></div><div class="vocab-foot">'+words.length+' kosakata tematik level B1. Progress tersimpan di browser/perangkat ini.</div>';
 const css=document.createElement('style');css.textContent='#t-wortschatz{max-width:900px;width:100%;margin:0 auto}.vocab-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}.vocab-stats>div{padding:12px;border:1px solid var(--line);border-radius:17px;background:var(--card);text-align:center}.vocab-stats b{display:block;font-size:1.35rem}.vocab-stats small,.vocab-meta,.vocab-foot,.vocab-note,.vocab-count{color:var(--sub);font-size:.8rem}.vocab-controls{display:grid;grid-template-columns:1fr minmax(150px,.8fr);gap:8px}.vocab-controls input,.vocab-controls select{width:100%;min-width:0}.vocab-modes{display:grid;grid-template-columns:1fr 1fr;gap:8px}.vocab-modes button{background:var(--card)}.vocab-modes button[aria-pressed=true]{background:linear-gradient(120deg,#7556ef,#2ac9b7);color:white}.vocab-card{min-height:250px;padding:22px;border-radius:25px;border:1px solid var(--line);background:linear-gradient(145deg,rgba(112,84,234,.22),rgba(35,198,181,.12)),var(--card);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10px;cursor:pointer;box-shadow:var(--shadow)}.vocab-word{font-size:clamp(1.5rem,4vw,2.1rem);font-weight:900;overflow-wrap:anywhere}.vocab-reveal{line-height:1.7}.vocab-reveal b{color:var(--a2)}.vocab-actions,.v-actions-two{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.v-actions-two{grid-template-columns:1fr 1fr;margin-top:8px}.vocab-actions button,.v-actions-two button{padding:10px 6px;font-size:.82rem}.vocab-options{display:grid;gap:8px;margin:12px 0}.vocab-options button{text-align:left}.vocab-options button:disabled{opacity:.8}.vocab-options button.correct{border-color:#2ac9b7;background:rgba(42,201,183,.16)}.vocab-options button.wrong{border-color:#ef7777;background:rgba(239,119,119,.12)}.vocab-foot{text-align:center;padding:10px}.vocab-note{text-align:center;min-height:1.3em}.vocab-recap{padding:14px}.vocab-recap-top{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;color:var(--sub);font-size:.8rem;margin:8px 0}.vocab-topic-recap{display:grid;grid-template-columns:1fr 1fr;gap:8px}.vocab-topic-row{font-size:.75rem;background:rgba(128,128,160,.1);border-radius:10px;padding:7px}.vocab-topic-row b{display:block;font-size:.8rem}.vocab-topic-bar{height:5px;border-radius:9px;background:var(--line);overflow:hidden;margin-top:5px}.vocab-topic-bar i{display:block;height:100%;background:linear-gradient(90deg,#8b72ff,#35d6c4)}.vocab-quiz-history{font-size:.76rem;color:var(--sub);margin-top:9px;line-height:1.6}@media(max-width:480px){.vocab-controls{grid-template-columns:1fr}.vocab-card{min-height:220px}.vocab-actions button,.v-actions-two button{font-size:.73rem}}';
 document.head.appendChild(css);
 $('vTopic').innerHTML='<option>Alle Themen</option>'+[...new Set(words.map(w=>w.topic))].map(t=>'<option>'+esc(t)+'</option>').join('');
 $('vTopic').onchange=e=>{topic=e.target.value;index=0;back=false;render()};
 $('vSearch').oninput=e=>{query=e.target.value;index=0;back=false;render()};
 $('vCard').onclick=flip;$('vCard').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}};
 $('vFlip').onclick=flip;$('vPrev').onclick=()=>move(-1);$('vNext').onclick=()=>move(1);
 $('vKnown').onclick=()=>mark(true);$('vAgain').onclick=()=>mark(false);
 $('vLearn').onclick=()=>mode(false);$('vQuiz').onclick=()=>mode(true);$('vNextQuestion').onclick=nextQuestion;
 render();
}
function render(){const rows=filtered(),d=read(),known=new Set(d.known||[]),reviewed=new Set(d.reviewed||[]),topics=[...new Set(words.map(w=>w.topic))];$('vTotal').textContent=words.length;$('vKnownCount').textContent=known.size;$('vPercent').textContent=Math.round(known.size/words.length*100)+'%';$('vReviewedCount').textContent=reviewed.size+' kata pernah diulang';const best=d.quiz.length?Math.max(...d.quiz.map(q=>Number(q.score)||0)):'—';$('vQuizBest').textContent='Nilai kuis terbaik: '+(best==='—'?'belum ada':best+'/10');$('vTopicRecap').innerHTML=topics.map(t=>{const all=words.filter(w=>w.topic===t),n=all.filter(w=>known.has(w.id)).length;return '<div class="vocab-topic-row"><b>'+esc(t)+'</b>'+n+'/'+all.length+' dikuasai<div class="vocab-topic-bar"><i style="width:'+(n/all.length*100)+'%"></i></div></div>'}).join('');$('vQuizHistory').textContent=d.quiz.length?'Kuis terakhir: '+d.quiz.slice(0,3).map(q=>new Date(q.date).toLocaleDateString('id-ID')+' · '+q.score+'/10').join(' | '):'Belum ada hasil kuis. Selesaikan kuis 10 soal untuk menyimpan nilai.';if(!rows.length){$('vWord').textContent='Tidak ditemukan';$('vCount').textContent='0 kata';$('vMeta').textContent='Coba kata lain atau pilih tema berbeda.';$('vReveal').hidden=true;$('vTap').hidden=true;return}index=(index+rows.length)%rows.length;const w=rows[index];$('vCount').textContent=(index+1)+' / '+rows.length+' · '+w.topic;$('vWord').textContent=w.word;$('vMeta').textContent='Plural: '+w.plural;$('vReveal').innerHTML='<b>Arti:</b> '+esc(w.meaning)+'<br><b>Contoh:</b> '+esc(w.example);$('vReveal').hidden=!back;$('vTap').hidden=back;$('vFlip').textContent=back?'Tutup arti':'Lihat arti';$('vStatus').textContent=known.has(w.id)?'✓ Sudah masuk daftar kata yang dikuasai.':''}
function flip(){back=!back;render()}
function move(n){const rows=filtered();if(!rows.length)return;index=(index+n+rows.length)%rows.length;back=false;render()}
function mark(isKnown){const rows=filtered();if(!rows.length)return;const w=rows[index],d=read();d.reviewed=[w.id,...(d.reviewed||[]).filter(x=>x!==w.id)];d.known=isKnown?[w.id,...(d.known||[]).filter(x=>x!==w.id)]:(d.known||[]).filter(x=>x!==w.id);save(d);move(1)}
function mode(q){$('vLearn').setAttribute('aria-pressed',String(!q));$('vQuiz').setAttribute('aria-pressed',String(q));$('vLearnPanel').hidden=q;$('vQuizPanel').hidden=!q;if(q&&!quiz)startQuiz()}
function shuffle(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function startQuiz(){quiz={items:shuffle(words).slice(0,10),at:0,score:0,answered:false};$('vNextQuestion').onclick=nextQuestion;showQuestion()}
function showQuestion(){if(!quiz)return;const q=quiz.items[quiz.at];$('vQuestion').textContent='Soal '+(quiz.at+1)+'/10 · Apa arti “'+q.word+'”?';$('vQuizFeedback').textContent='';$('vNextQuestion').hidden=true;quiz.answered=false;const distractors=shuffle(words.filter(x=>x.id!==q.id&&x.meaning!==q.meaning)).slice(0,3);const opts=shuffle([{id:q.id,meaning:q.meaning},...distractors.map(x=>({id:x.id,meaning:x.meaning}))]);$('vOptions').innerHTML=opts.map(o=>'<button type="button" data-answer="'+o.id+'">'+esc(o.meaning)+'</button>').join('');[...$('vOptions').querySelectorAll('button')].forEach(b=>b.onclick=()=>answer(b,Number(b.dataset.answer),q.id))}
function answer(btn,selectedId,correctId){if(!quiz||quiz.answered)return;quiz.answered=true;const correct=selectedId===correctId;if(correct)quiz.score++;[...$('vOptions').querySelectorAll('button')].forEach(b=>{b.disabled=true;const id=Number(b.dataset.answer);if(id===correctId)b.classList.add('correct');if(id===selectedId&&id!==correctId)b.classList.add('wrong')});$('vQuizFeedback').textContent=correct?'✓ Richtig! Jawaban benar.':'Belum tepat. Jawaban yang benar: '+quiz.items[quiz.at].meaning;$('vNextQuestion').hidden=false;$('vNextQuestion').textContent=quiz.at===9?'Lihat hasil':'Soal berikutnya →'}
function nextQuestion(){if(!quiz)return;if(quiz.at<9){quiz.at++;showQuestion();return}finishQuiz()}
function finishQuiz(){const result={date:new Date().toISOString(),score:quiz.score};const d=read();d.quiz=[result,...d.quiz].slice(0,20);save(d);$('vQuestion').textContent='Hasil latihan: '+quiz.score+'/10';$('vOptions').innerHTML='<p>'+(quiz.score>=8?'Sehr gut! Pertahankan.':quiz.score>=6?'Gut! Ulangi kata yang salah.':'Terus berlatih, kamu bisa!')+'</p>';$('vQuizFeedback').textContent='Nilai tersimpan. Rekap belajar sudah diperbarui.';$('vNextQuestion').textContent='Ulangi kuis';$('vNextQuestion').hidden=false;$('vNextQuestion').onclick=()=>{startQuiz();render()};render()}
function mode(q){$('vLearn').setAttribute('aria-pressed',String(!q));$('vQuiz').setAttribute('aria-pressed',String(q));$('vLearnPanel').hidden=q;$('vQuizPanel').hidden=!q;if(q&&!quiz)startQuiz()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
