/* Goethe B1 preparation dashboard, full simulation orchestration and local progress history. */
(function(){
'use strict';
const ORDER=['Lesen','Hören','Schreiben','Sprechen'];
const STORE='sprichmal_b1_prep_v1';
const $=id=>document.getElementById(id);
let fullRun=null,fullTick=null,fullStarted=0;

function mountUI(){
 const home=$('examhome'),clock=$('examclock');
 if(!home||!$('exammodules')||!clock)return false;
 if(!$('b1prep')){
  const panel=document.createElement('div');panel.id='b1prep';panel.className='b1-prep';
  panel.innerHTML='<div class="b1-prep-head"><div><b>🎓 B1 Prüfungsvorbereitung</b><small>Persiapan ujian terarah dengan evaluasi AI</small></div><span id="prepReadiness" class="prep-score">—</span></div><div class="prep-meter"><div id="prepMeterFill"></div></div><div id="prepReadinessText" class="hint">Mulai latihan untuk membangun profil kesiapan.</div><div class="prep-actions"><button id="prepFullStart" class="primary">▶ Simulasi Goethe B1 lengkap</button><button id="prepDashboardToggle">Dashboard & riwayat</button></div><div id="prepDashboard" hidden><div class="prep-grid" id="prepModuleScores"></div><div class="prep-columns"><div><b>Area yang perlu diperbaiki</b><div id="prepWeaknesses" class="prep-list"></div></div><div><b>Personal Lernplan</b><div id="prepPlan" class="prep-list"></div></div></div><div class="prep-corrections"><b>AI Fehleranalyse · koreksi terbaru</b><div id="prepCorrections" class="prep-list"></div></div><b>Riwayat Prüfung</b><div id="prepHistory" class="prep-history"></div></div>';
  home.insertBefore(panel,home.firstChild);
 }
 if(!$('prepFullClock')){const t=document.createElement('div');t.id='prepFullClock';t.className='prep-clock';t.hidden=true;clock.insertAdjacentElement('afterend',t)}
 if(!$('b1-prep-style')){
  const style=document.createElement('style');style.id='b1-prep-style';style.textContent='.b1-prep{border:1px solid var(--line);border-radius:18px;padding:14px;margin-bottom:16px;background:linear-gradient(140deg,var(--soft),var(--card))}.b1-prep-head{display:flex;justify-content:space-between;align-items:center;gap:12px}.b1-prep-head small{display:block;color:var(--sub);font-size:.78rem;margin-top:3px}.prep-score{font-size:1.6rem;font-weight:900;color:var(--a)}.prep-meter{height:9px;border-radius:20px;background:var(--line);overflow:hidden;margin:12px 0 7px}.prep-meter>div{height:100%;width:0;background:linear-gradient(90deg,#e5a33a,#16a36a);transition:width .3s}.prep-actions{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.prep-actions button{flex:1;min-width:150px}.prep-clock{padding:10px;border-radius:12px;background:var(--card);font-weight:800;font-variant-numeric:tabular-nums;margin:8px 0}.prep-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:12px 0}.prep-stat{padding:9px 6px;border-radius:12px;background:var(--card);border:1px solid var(--line);text-align:center}.prep-stat b{display:block;font-size:1.1rem}.prep-stat small{font-size:.68rem;color:var(--sub)}.prep-columns{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:12px 0}.prep-list{font-size:.8rem;color:var(--sub);padding:7px 0;line-height:1.6}.prep-history{display:grid;gap:7px;margin-top:8px}.prep-history-item{display:flex;justify-content:space-between;gap:8px;padding:9px;border-radius:10px;background:var(--card);border:1px solid var(--line);font-size:.8rem}@media(max-width:380px){.prep-grid{grid-template-columns:repeat(2,1fr)}.prep-columns{grid-template-columns:1fr}}';
  document.head.appendChild(style);
 }
 return true;
}

function read(){try{const x=JSON.parse(localStorage.getItem(STORE)||'{}');return {history:Array.isArray(x.history)?x.history:[],weaknesses:Array.isArray(x.weaknesses)?x.weaknesses:[],plan:Array.isArray(x.plan)?x.plan:[],corrections:Array.isArray(x.corrections)?x.corrections:[]}}catch{return {history:[],weaknesses:[],plan:[]}}}
function write(x){try{localStorage.setItem(STORE,JSON.stringify(x))}catch(e){console.warn('B1 progress could not be saved',e)}}
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function render(){
 const data=read(),latest=data.history.find(h=>Object.keys(h.scores||{}).length===4),scores=latest?.scores||{};
 const vals=ORDER.map(k=>Number(scores[k])).filter(Number.isFinite),avg=vals.length?Math.round(vals.reduce((a,b)=>a+b,0)/vals.length):0;
 const ready=latest&&vals.length===4?Math.min(...ORDER.map(k=>Number(scores[k]))):null;
 $('prepReadiness').textContent=ready===null?'—':ready+'%';
 $('prepMeterFill').style.width=(ready||0)+'%';
 $('prepReadinessText').textContent=ready===null?'Belum ada simulasi lengkap. Hasil modul latihan akan tersimpan setelah dinilai.':ready>=75?'Semua modul latihan sudah melewati 75%. Pertahankan konsistensi.':ready>=60?'Semua modul latihan mencapai target 60%. Fokus menaikkan modul terendah.':'Ada modul di bawah target latihan 60%. Ikuti Lernplan sebelum simulasi berikutnya.';
 $('prepModuleScores').innerHTML=ORDER.map(k=>'<div class="prep-stat"><b>'+(Number.isFinite(Number(scores[k]))?Math.round(scores[k])+'%':'—')+'</b><small>'+k+'</small></div>').join('');
 const weak=data.weaknesses.slice(0,5);
 $('prepWeaknesses').innerHTML=weak.length?weak.map(w=>'<div>• '+esc(w)+'</div>').join(''):'<div>Belum ada kesalahan tersimpan. Selesaikan Schreiben atau Sprechen untuk mendapat analisis AI.</div>';
 $('prepCorrections').innerHTML=data.corrections.length?data.corrections.slice(0,8).map(c=>'<div><b>'+esc(c.module)+'</b> · '+esc(c.fix)+'</div>').join(''):'<div>Belum ada koreksi AI. Kirim jawaban Schreiben atau rekaman Sprechen agar Lena menganalisisnya.</div>';
 $('prepPlan').innerHTML=(data.plan.length?data.plan:['1. Kerjakan satu Teil Lesen dan catat kosakata baru.','2. Dengarkan audio Hören dua kali lalu jelaskan inti informasinya.','3. Tulis satu email B1 dan periksa struktur kalimat.','4. Latih presentasi Sprechen selama 3 menit.']).map(x=>'<div>• '+esc(x)+'</div>').join('');
 $('prepHistory').innerHTML=data.history.length?data.history.slice(0,8).map(h=>'<div class="prep-history-item"><span>'+esc(new Date(h.date).toLocaleString('id-ID'))+'<br><small>'+esc(h.label||'Latihan')+'</small></span><b>'+esc(h.average)+'%</b></div>').join(''):'<div class="hint">Belum ada riwayat. Hasil latihan akan muncul di sini.</div>';
}
function classify(answers,module){
 const fixes=Object.values(answers||{}).flatMap(a=>Array.isArray(a?.fix)?a.fix:[]);
 const text=fixes.join(' ').toLowerCase(),out=[];
 const rules=[['Artikel, gender, dan kasus (der/die/das; Akkusativ/Dativ)',/artikel|akkusativ|dativ|kasus|gender|der |die |das /],['Konjugasi dan bentuk kata kerja',/verb|konjug|konjugation|kata kerja|perfekt|präteritum/],['Urutan kata dan Nebensatz',/wortstellung|satzbau|nebensatz|verbposition|urutan kata/],['Preposisi dan kasus setelah preposisi',/präposition|preposition|preposisi/],['Kosakata dan ekspresi B1',/wortschatz|vokabular|vocabulary|kosakata|ausdruck/],['Kohesi, konektor, dan struktur teks',/kohärenz|konnektor|verbindung|struktur|coherence/],['Pelafalan dan kelancaran berbicara',/aussprache|pronunciation|fluency|kelancaran|pelafalan/]];
 for(const [label,re] of rules)if(re.test(text))out.push(label);
 if(module==='Sprechen'&&!out.includes('Pelafalan dan kelancaran berbicara'))out.push('Pelafalan dan kelancaran berbicara');
 if(module==='Schreiben'&&!out.includes('Kohesi, konektor, dan struktur teks'))out.push('Kohesi, konektor, dan struktur teks');
 if(!out.length&&fixes.length)out.push('Tinjau koreksi AI: '+fixes.slice(0,2).join('; ').slice(0,160));
 return out;
}
function makePlan(scores,weak){
 const low=ORDER.filter(k=>Number.isFinite(Number(scores[k]))).sort((a,b)=>Number(scores[a])-Number(scores[b]));
 const plan=[];
 if(low[0])plan.push('Prioritas 1 — '+low[0]+': ulangi dua Teil yang paling sulit, lalu kerjakan ulang tanpa bantuan.');
 if(weak.some(x=>/Artikel|Preposisi/.test(x)))plan.push('Grammar: latihan Artikel, Dativ/Akkusativ, dan preposisi selama 20 menit.');
 if(weak.some(x=>/Urutan kata|Konjugasi/.test(x)))plan.push('Grammar: buat 10 kalimat dengan Nebensatz, Perfekt, dan konjugasi yang benar.');
 if(weak.some(x=>/Kohesi/.test(x)))plan.push('Schreiben: tulis satu email 80 kata dengan deshalb, obwohl, außerdem, dan trotzdem.');
 if(weak.some(x=>/Pelafalan/.test(x)))plan.push('Sprechen: rekam presentasi 3 menit, dengarkan ulang, lalu jawab 3 pertanyaan lanjutan.');
 if(!plan.length)plan.push('Pertahankan latihan empat modul dan lakukan satu simulasi penuh lagi untuk mengukur konsistensi.');
 plan.push('Akhiri sesi dengan 15 menit mengulang kosakata dan kesalahan dari latihan terakhir.');
 return plan.slice(0,5);
}
function stopClock(){if(fullTick)clearInterval(fullTick);fullTick=null;$('prepFullClock').hidden=true}
function clock(){const total=180*60;fullTick=setInterval(()=>{const left=Math.max(0,total-Math.floor((Date.now()-fullStarted)/1000));$('prepFullClock').textContent='⏱ Simulasi lengkap · '+String(Math.floor(left/3600)).padStart(2,'0')+':'+String(Math.floor(left%3600/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0')+' tersisa';if(!left){$('prepFullClock').textContent='Waktu total simulasi selesai. Selesaikan atau akhiri bagian yang sedang berjalan.';stopClock();$('prepFullClock').hidden=false}},1000)}
function startFull(){if(!window.B1_EXAM||ORDER.some(k=>!B1_EXAM[k])){alert('Data empat modul B1 belum lengkap.');return}fullRun={index:0,scores:{},details:{},corrections:{},startedAt:new Date().toISOString()};fullStarted=Date.now();$('prepFullClock').hidden=false;clock();window.examStart(ORDER[0]);}
function completeModule(){
 if(!fullRun)return;
 const module=ORDER[fullRun.index],answers=window.B1ExamState?.answers||{};
 const scored=Object.values(answers).map(a=>Number(a?.score)).filter(Number.isFinite);
 fullRun.scores[module]=scored.length?Math.round(scored.reduce((a,b)=>a+b,0)/scored.length):0;
 fullRun.details[module]=classify(answers,module);
 fullRun.corrections[module]=Object.values(answers).flatMap(a=>(a?.fix||[]).map(f=>({module,fix:String(f)})));
 fullRun.index++;
 if(fullRun.index<ORDER.length){
  $('examfeedback').textContent+='\n\nSimulasi lengkap: '+fullRun.index+'/4 modul selesai. Modul berikutnya: '+ORDER[fullRun.index]+'.';
  setTimeout(()=>{if(fullRun)window.examStart(ORDER[fullRun.index])},1300);
 }else{
  const vals=ORDER.map(k=>fullRun.scores[k]),average=Math.round(vals.reduce((a,b)=>a+b,0)/4);
  const data=read(),weak=[...new Set(ORDER.flatMap(k=>fullRun.details[k]||[]))];
  const plan=makePlan(fullRun.scores,weak);
  data.weaknesses=weak;data.plan=plan;data.corrections=[...ORDER.flatMap(k=>fullRun.corrections[k]||[]),...data.corrections].slice(0,30);
  data.history.unshift({date:new Date().toISOString(),label:'Goethe B1 Prüfungssimulation',scores:fullRun.scores,average,weaknesses:weak});
  data.history=data.history.slice(0,20);write(data);
  const passedAll=ORDER.every(k=>fullRun.scores[k]>=60),below=ORDER.filter(k=>fullRun.scores[k]<60);
  $('examfeedback').textContent='SIMULASI GOETHE B1 SELESAI\n\nNilai rata-rata latihan: '+average+'/100\n'+ORDER.map(k=>k+': '+fullRun.scores[k]+'/100').join('\n')+'\n\n'+(passedAll?'Semua modul mencapai target latihan minimal 60%.': 'Modul yang perlu ditingkatkan: '+below.join(', ')+'. Ikuti Lernplan dan ulangi simulasi.')+'\n\nIni evaluasi latihan AI, bukan sertifikat atau keputusan resmi Goethe-Institut.';
  stopClock();fullRun=null;render();$('prepDashboard').hidden=false;
 }
}
const originalFinish=window.examFinish;
if(typeof originalFinish==='function')window.examFinish=function(){
 originalFinish();
 if(fullRun){completeModule();return}
 const module=window.B1ExamState?.module||'Latihan';
 const answers=window.B1ExamState?.answers||{};
 const scored=Object.values(answers).map(a=>Number(a?.score)).filter(Number.isFinite);
 if(!scored.length)return;
 const average=Math.round(scored.reduce((a,b)=>a+b,0)/scored.length),data=read(),weak=classify(answers,module);
 data.weaknesses=[...new Set([...weak,...data.weaknesses])].slice(0,10);
 data.corrections=[...Object.values(answers).flatMap(a=>(a?.fix||[]).map(f=>({module,fix:String(f)}))),...data.corrections].slice(0,30);
 data.plan=makePlan({[module]:average},data.weaknesses);
 data.history.unshift({date:new Date().toISOString(),label:'Latihan '+module,scores:{[module]:average},average,weaknesses:weak});
 data.history=data.history.slice(0,20);write(data);render();
};
// Mount the controls before attaching listeners; otherwise these buttons do not exist yet.
mountUI();render();
$('prepFullStart')?.addEventListener('click',startFull);
$('prepDashboardToggle')?.addEventListener('click',()=>{$('prepDashboard').hidden=!$('prepDashboard').hidden;render()});
document.querySelectorAll('#exammodules [data-exam]').forEach(b=>b.addEventListener('click',()=>{if(fullRun){fullRun=null;stopClock()}}));
$('examback')?.addEventListener('click',()=>{if(fullRun){fullRun=null;stopClock();render()}});
window.B1Prep={render,read,startFull,stop:()=>{fullRun=null;stopClock()}};
})();
