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
['Gesellschaft & Beziehungen','der Vorschlag','die Vorschläge','usulan','Ich finde deinen Vorschlag sehr interessant.']
];
const words=raw.map((r,i)=>({id:i,topic:r[0],word:r[1],plural:r[2],meaning:r[3],example:r[4]}));
const KEY='sprichmal_b1_vocab_v1', $=id=>document.getElementById(id);
let topic='Alle Themen',query='',index=0,back=false,quiz=null;
function read(){try{return JSON.parse(localStorage.getItem(KEY)||'{"known":[],"reviewed":[],"quiz":[]}')}catch(e){return {known:[],reviewed:[],quiz:[]}}}
function save(d){try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function filtered(){return words.filter(w=>(topic==='Alle Themen'||w.topic===topic)&&(!query||[w.word,w.meaning,w.example,w.topic].join(' ').toLowerCase().includes(query.toLowerCase())))}
function mount(){
 const root=$('b1vocab-root');if(!root||root.dataset.ready)return;root.dataset.ready='1';
 root.innerHTML='<div class="vocab-stats"><div><b id="vTotal">68</b><small>Kosakata</small></div><div><b id="vKnownCount">0</b><small>Dikuasai</small></div><div><b id="vPercent">0%</b><small>Progress</small></div></div><div class="vocab-controls"><input id="vSearch" placeholder="Cari kata atau arti…" aria-label="Cari kosakata"><select id="vTopic" aria-label="Pilih tema"></select></div><div class="vocab-modes"><button id="vLearn" aria-pressed="true">📖 Belajar</button><button id="vQuiz">🧠 Kuis B1</button></div><div id="vLearnPanel"><div class="vocab-card" id="vCard" role="button" tabindex="0"><div class="vocab-count" id="vCount"></div><div class="vocab-word" id="vWord"></div><div class="vocab-meta" id="vMeta"></div><div class="vocab-reveal" id="vReveal" hidden></div><small id="vTap">Ketuk kartu untuk melihat arti dan contoh</small></div><div class="vocab-actions"><button id="vPrev">← Sebelumnya</button><button id="vFlip" class="primary">Lihat arti</button><button id="vNext">Berikutnya →</button></div><div class="v-actions-two"><button id="vKnown">✓ Sudah hafal</button><button id="vAgain">↻ Ulangi lagi</button></div><div class="vocab-note" id="vStatus"></div></div><div id="vQuizPanel" hidden><div class="card"><b id="vQuestion">Pilih arti yang benar</b><div id="vOptions" class="vocab-options"></div><div id="vQuizFeedback"></div><button id="vNextQuestion" class="primary" style="width:100%;margin-top:10px" hidden>Soal berikutnya</button></div></div><div class="vocab-foot">68 kosakata tematik level B1. Progress tersimpan di browser/perangkat ini.</div>';
 const css=document.createElement('style');css.textContent='#t-wortschatz{max-width:900px;width:100%;margin:0 auto}.vocab-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}.vocab-stats>div{padding:12px;border:1px solid var(--line);border-radius:17px;background:var(--card);text-align:center}.vocab-stats b{display:block;font-size:1.35rem}.vocab-stats small,.vocab-meta,.vocab-foot,.vocab-note,.vocab-count{color:var(--sub);font-size:.8rem}.vocab-controls{display:grid;grid-template-columns:1fr minmax(150px,.8fr);gap:8px}.vocab-controls input,.vocab-controls select{width:100%;min-width:0}.vocab-modes{display:grid;grid-template-columns:1fr 1fr;gap:8px}.vocab-modes button{background:var(--card)}.vocab-modes button[aria-pressed=true]{background:linear-gradient(120deg,#7556ef,#2ac9b7);color:white}.vocab-card{min-height:250px;padding:22px;border-radius:25px;border:1px solid var(--line);background:linear-gradient(145deg,rgba(112,84,234,.22),rgba(35,198,181,.12)),var(--card);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10px;cursor:pointer;box-shadow:var(--shadow)}.vocab-word{font-size:clamp(1.5rem,4vw,2.1rem);font-weight:900;overflow-wrap:anywhere}.vocab-reveal{line-height:1.7}.vocab-reveal b{color:var(--a2)}.vocab-actions,.v-actions-two{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.v-actions-two{grid-template-columns:1fr 1fr;margin-top:8px}.vocab-actions button,.v-actions-two button{padding:10px 6px;font-size:.82rem}.vocab-options{display:grid;gap:8px;margin:12px 0}.vocab-options button{text-align:left}.vocab-options button:disabled{opacity:.8}.vocab-options button.correct{border-color:#2ac9b7;background:rgba(42,201,183,.16)}.vocab-options button.wrong{border-color:#ef7777;background:rgba(239,119,119,.12)}.vocab-foot{text-align:center;padding:10px}.vocab-note{text-align:center;min-height:1.3em}@media(max-width:480px){.vocab-controls{grid-template-columns:1fr}.vocab-card{min-height:220px}.vocab-actions button,.v-actions-two button{font-size:.73rem}}';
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
function render(){const rows=filtered(),d=read(),known=new Set(d.known||[]);$('vTotal').textContent=words.length;$('vKnownCount').textContent=known.size;$('vPercent').textContent=Math.round(known.size/words.length*100)+'%';if(!rows.length){$('vWord').textContent='Tidak ditemukan';$('vCount').textContent='0 kata';$('vMeta').textContent='Coba kata lain atau pilih tema berbeda.';$('vReveal').hidden=true;$('vTap').hidden=true;return}index=(index+rows.length)%rows.length;const w=rows[index];$('vCount').textContent=(index+1)+' / '+rows.length+' · '+w.topic;$('vWord').textContent=w.word;$('vMeta').textContent='Plural: '+w.plural;$('vReveal').innerHTML='<b>Arti:</b> '+esc(w.meaning)+'<br><b>Contoh:</b> '+esc(w.example);$('vReveal').hidden=!back;$('vTap').hidden=back;$('vFlip').textContent=back?'Tutup arti':'Lihat arti';$('vStatus').textContent=known.has(w.id)?'✓ Sudah masuk daftar kata yang dikuasai.':''}
function flip(){back=!back;render()}
function move(n){const rows=filtered();if(!rows.length)return;index=(index+n+rows.length)%rows.length;back=false;render()}
function mark(isKnown){const rows=filtered();if(!rows.length)return;const w=rows[index],d=read();d.reviewed=[w.id,...(d.reviewed||[]).filter(x=>x!==w.id)];d.known=isKnown?[w.id,...(d.known||[]).filter(x=>x!==w.id)]:(d.known||[]).filter(x=>x!==w.id);save(d);move(1)}
function mode(q){$('vLearn').setAttribute('aria-pressed',String(!q));$('vQuiz').setAttribute('aria-pressed',String(q));$('vLearnPanel').hidden=q;$('vQuizPanel').hidden=!q;if(q&&!quiz)startQuiz()}
function startQuiz(){quiz={items:[...words].sort(()=>Math.random()-.5).slice(0,10),at:0,score:0,answered:false};showQuestion()}
function showQuestion(){const q=quiz.items[quiz.at];$('vQuestion').textContent='Soal '+(quiz.at+1)+'/10 · Apa arti “'+q.word+'”?';$('vQuizFeedback').textContent='';$('vNextQuestion').hidden=true;quiz.answered=false;const opts=[q.meaning,...words.filter(x=>x.id!==q.id).sort(()=>Math.random()-.5).slice(0,3).map(x=>x.meaning)].sort(()=>Math.random()-.5);$('vOptions').innerHTML=opts.map((o,i)=>'<button data-answer="'+i+'">'+esc(o)+'</button>').join('');[...$('vOptions').querySelectorAll('button')].forEach(b=>b.onclick=()=>answer(b,opts[Number(b.dataset.answer)]===q.meaning,q.meaning))}
function answer(btn,correct,right){if(quiz.answered)return;quiz.answered=true;if(correct)quiz.score++;[...$('vOptions').querySelectorAll('button')].forEach(b=>{b.disabled=true;if(b.textContent===right)b.classList.add('correct')});if(!correct)btn.classList.add('wrong');$('vQuizFeedback').textContent=correct?'✓ Richtig! Jawaban benar.':'Belum tepat. Arti yang benar: '+right;$('vNextQuestion').hidden=false;$('vNextQuestion').textContent=quiz.at===9?'Lihat hasil':'Soal berikutnya →'}
function nextQuestion(){if(quiz.at<9){quiz.at++;showQuestion();return}const d=read();d.quiz=[{date:new Date().toISOString(),score:quiz.score},...(d.quiz||[])].slice(0,20);save(d);$('vQuestion').textContent='Hasil latihan: '+quiz.score+'/10';$('vOptions').innerHTML='<p>'+(quiz.score>=8?'Sehr gut! Pertahankan.':quiz.score>=6?'Gut! Ulangi kata yang salah.':'Terus berlatih, kamu bisa!')+'</p>';$('vQuizFeedback').textContent='Kuis selesai. Progress kosakata tetap tersimpan.';$('vNextQuestion').textContent='Mulai kuis baru';$('vNextQuestion').onclick=()=>{quiz=null;startQuiz()}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
