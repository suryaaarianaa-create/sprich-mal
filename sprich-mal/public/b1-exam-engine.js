
const EXAM=window.B1_EXAM;
let exMod='',exIndex=0,exAnswers={},exDrafts={},exChoice=-1,exRec=null,exStart=0,exTick=null,exDialogue=[],exFinished=false,exCancelled=false,exScoring=false,exMicPending=false,exRun=0;
window.B1ExamState={get module(){return exMod},get answers(){return exAnswers},set answers(v){exAnswers=v},get run(){return exRun}};
function examHome(){exRun++;exMicPending=false;if(exRec&&exRec.state==='recording'){exCancelled=true;exRec.stop()}if(exTick)clearInterval(exTick);exFinished=false;$('examhome').hidden=false;$('examwork').hidden=true;$('examPartNav').textContent='';}
function examStart(mod){if(!EXAM[mod])return;exMicPending=false;exMod=mod;exRun++;exIndex=0;exAnswers={};exDrafts={};exDialogue=[];exFinished=false;exCancelled=false;exScoring=false;$('examnext').textContent='Lanjut →';$('examPartNav').hidden=false;exStart=Date.now();$('examhome').hidden=true;$('examwork').hidden=false;$('examcontrols').hidden=false;$('examnextrow').hidden=true;buildExamPartNav();examDraw();if(exTick)clearInterval(exTick);exTick=setInterval(()=>{const sec=Math.max(0,EXAM[exMod].minutes*60-Math.floor((Date.now()-exStart)/1000));$('examclock').textContent='⏱ '+String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')+' · '+(exIndex+1)+'/'+EXAM[exMod].tasks.length;if(sec===0)$('examclock').textContent='⏱ Zeit abgelaufen · Du kannst die Aufgabe noch beenden.'},1000);}
function buildExamPartNav(){const box=$('examPartNav');box.textContent='';EXAM[exMod].parts.forEach(p=>{const b=document.createElement('button');b.type='button';b.textContent='Teil '+p.id+' · '+p.count;b.dataset.part=p.id;b.onclick=()=>{if(exScoring||exRec&&exRec.state==='recording')return;const i=EXAM[exMod].tasks.findIndex(t=>t.part===p.id);if(i>=0){exIndex=i;examDraw()}};box.append(b)});}
function examDraw(){const t=EXAM[exMod].tasks[exIndex],part=EXAM[exMod].parts.find(p=>p.id===t.part),inPart=EXAM[exMod].tasks.filter(x=>x.part===t.part),partIndex=inPart.indexOf(t)+1;exChoice=Number.isInteger(exDrafts[exIndex])?exDrafts[exIndex]:-1;exDialogue=[];$('examnextrow').hidden=true;$('examtitle').textContent='Goethe B1 · '+exMod+' — Teil '+t.part;$('examPartNav').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.part)===t.part));$('examclock').textContent=(part?part.title+' · '+part.time:'')+' | Aufgabe '+partIndex+'/'+inPart.length+' | Gesamt '+(exIndex+1)+'/'+EXAM[exMod].tasks.length;$('examcontext').textContent=t.context||'';$('examcontext').hidden=!t.context;$('examtask').textContent=t.q;$('examfeedback').textContent='';$('examchoices').textContent='';$('examanswer').hidden=!t.writing;$('examanswer').value=typeof exDrafts[exIndex]==='string'?exDrafts[exIndex]:'';$('examanswer').oninput=()=>{exDrafts[exIndex]=$('examanswer').value};$('examanswer').placeholder=t.minWords?'Tulis jawaban bahasa Jerman (target ±'+(t.minWords===25?'40':'80')+' kata)…':'Tulis jawaban dalam bahasa Jerman…';$('examaudio').hidden=!t.audio;$('examrecord').hidden=!t.speaking;$('examrecord').textContent='🎤 Rekam jawaban';$('examsubmit').hidden=!!t.speaking;if(t.speaking&&t.part!==2){$('examfeedback').textContent='Lena menyiapkan partner ujian…';api('examiner',{part:'Teil '+t.part,prompt:t.prompt,history:[],text:''}).then(j=>{if(exMod!=='Sprechen'||EXAM[exMod].tasks[exIndex]!==t)return;exDialogue.push({role:'ai',text:j.reply||''});$('examfeedback').textContent=j.reply||'Partner AI siap. Mulai bicara!';say(j.reply||'').catch(()=>{});}).catch(e=>$('examfeedback').textContent='AI belum tersambung: '+e.message);}else if(t.speaking){$('examfeedback').textContent='Sekarang giliran presentasimu. Kamu punya waktu sekitar 3 menit.';}if(t.opts)t.opts.forEach((v,i)=>{const b=document.createElement('button');b.type='button';b.textContent=String.fromCharCode(65+i)+'. '+v;b.onclick=()=>{exChoice=i;exDrafts[exIndex]=i;[...$('examchoices').children].forEach((x,j)=>x.setAttribute('aria-pressed',j===i));};b.setAttribute('aria-pressed',String(exChoice===i));$('examchoices').append(b);});}
$('exammodules').querySelectorAll('[data-exam]').forEach(b=>b.onclick=()=>examStart(b.dataset.exam));
$('examback').onclick=examHome;
$('examaudio').onclick=()=>{const t=EXAM[exMod].tasks[exIndex];if(t.audio)say(t.audio);};
async function examScore(text,taskIndex=exIndex,moduleName=exMod,answerSet=exAnswers,run=exRun){const idx=taskIndex,t=EXAM[moduleName].tasks[idx];exScoring=true;$('examfeedback').textContent='Lena sedang menilai…';try{const j=await api('judge',{prompt:t.prompt||'Nilai kemampuan bahasa Jerman level B1, beri skor 0–10, koreksi dan penjelasan bahasa Indonesia.',text,level:'B1'});const score=Math.max(0,Math.min(100,Math.round(Number(j.score||0)*10)));answerSet[idx]={score,good:[].concat(j.good||[]),fix:[].concat(j.fix||[]),spoken:String(j.spoken||''),text:String(text||'')};if(exRun===run&&exMod===moduleName&&exIndex===idx){$('examfeedback').textContent='Skor latihan: '+score+'/100 '+(score>=60?'· Target latihan tercapai':'· Perlu latihan lagi')+'\n\n👍 '+[].concat(j.good||[]).join('\n👍 ')+'\n\n🔧 '+[].concat(j.fix||[]).join('\n🔧 ')+'\n\n'+String(j.spoken||'');$('examnextrow').hidden=false;if(j.spoken)say(String(j.spoken));}}catch(e){if(exMod===moduleName&&exIndex===idx)$('examfeedback').textContent='Gagal menilai: '+e.message;}finally{if(exRun===run)exScoring=false;}}
function examFinish(){exFinished=true;const scores=Object.values(exAnswers).map(x=>x.score).filter(Number.isFinite),avg=scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):0;$('examtask').textContent='Modul '+exMod+' selesai.';$('examcontext').hidden=true;$('examchoices').textContent='';$('examanswer').hidden=true;$('examcontrols').hidden=true;$('examfeedback').textContent='Hasil latihan: '+avg+'/100\nTerjawab: '+scores.length+'/'+EXAM[exMod].tasks.length+' Aufgaben.\n'+(avg>=60?'Target 60% tercapai.':'Target 60% belum tercapai.')+'\n\nIni skor latihan AI, bukan hasil sertifikasi resmi.';$('examPartNav').hidden=true;$('examnext').textContent='Kembali ke modul';$('examnextrow').hidden=false;clearInterval(exTick);$('examclock').textContent='Selesai';}
$('examnext').onclick=()=>{if(exScoring)return;if(exFinished){$('examcontrols').hidden=false;examHome();return;}if(exIndex+1<EXAM[exMod].tasks.length){exIndex++;examDraw();}else examFinish();};
$('examsubmit').onclick=()=>{const t=EXAM[exMod].tasks[exIndex];if(t.opts){if(exChoice<0){$('examfeedback').textContent='Pilih satu jawaban dulu.';return;}const ok=exChoice===t.a;exAnswers[exIndex]={score:ok?100:0};$('examfeedback').textContent=ok?'✅ Richtig!':'❌ Leider falsch. Jawaban benar: '+t.opts[t.a];$('examnextrow').hidden=false;}else if(t.writing){const v=$('examanswer').value.trim(),words=v.split(/\s+/).filter(Boolean).length;if(words<(t.minWords||10)){$('examfeedback').textContent='Jawaban masih terlalu pendek ('+words+' kata). Minimal latihan '+t.minWords+' kata.';return;}examScore(v);}};
$('examrecord').onclick=async()=>{
if(exMicPending)return;
if(exRec){if(exRec.state==='recording')exRec.stop();return;}
if(busy||callOn){$('examfeedback').textContent='Tutup sesi live dulu.';return;}
if(!navigator.mediaDevices||!window.MediaRecorder){$('examfeedback').textContent='Browser ini tidak mendukung rekaman mikrofon. Gunakan Chrome atau Safari.';return;}
const run=exRun,moduleName=exMod,taskIndex=exIndex,t=EXAM[moduleName].tasks[taskIndex],answerSet=exAnswers,dialogue=exDialogue;
let stream;exMicPending=true;$('examrecord').disabled=true;
try{
stream=await navigator.mediaDevices.getUserMedia({audio:true});
if(exRun!==run||exMod!==moduleName||exIndex!==taskIndex){stream.getTracks().forEach(x=>x.stop());return;}
const chunks=[],opts={audioBitsPerSecond:32000};
if(MediaRecorder.isTypeSupported('audio/webm;codecs=opus'))opts.mimeType='audio/webm;codecs=opus';
const r=exRec=new MediaRecorder(stream,opts);
r.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data);};
r.onerror=()=>{if(exRun===run&&exMod===moduleName&&exIndex===taskIndex){$('examfeedback').textContent='Perekaman gagal. Coba lagi.';$('examrecord').textContent='🎤 Rekam jawaban';}stream.getTracks().forEach(x=>x.stop());exRec=null;};
r.onstop=()=>{
stream.getTracks().forEach(x=>x.stop());exRec=null;
if(exCancelled){exCancelled=false;return;}
if(exRun===run&&exMod===moduleName&&exIndex===taskIndex)$('examrecord').textContent='🎤 Rekam lagi';
const blob=new Blob(chunks,{type:r.mimeType||'audio/webm'});
if(!blob.size){if(exRun===run&&exMod===moduleName&&exIndex===taskIndex)$('examfeedback').textContent='Rekaman kosong. Coba bicara lebih dekat ke mikrofon.';return;}
const reader=new FileReader();
reader.onerror=()=>{if(exRun===run&&exMod===moduleName&&exIndex===taskIndex)$('examfeedback').textContent='Gagal membaca file rekaman. Coba lagi.';};
reader.onload=async()=>{
try{
const encoded=String(reader.result||'').split(',')[1];
if(!encoded)throw new Error('Data rekaman tidak terbaca. Coba rekam lagi.');
const st=await api('stt',{audio:encoded,mime:blob.type});
if(!st.text)throw new Error('Suara tidak terdengar. Coba rekam lagi.');
if(moduleName==='Sprechen'){
dialogue.push({role:'user',text:st.text});
if(exRun===run&&exMod===moduleName&&exIndex===taskIndex)$('examfeedback').textContent='Transkrip: '+st.text+'\n\nLena sedang merespons…';
const j=await api('examiner',{part:'Teil '+t.part,prompt:t.prompt,history:dialogue.slice(0,-1),text:st.text});
const reply=String(j.reply||'');dialogue.push({role:'ai',text:reply});
const score=Math.max(0,Math.min(100,Math.round(Number(j.score||0)*10)));answerSet[taskIndex]={score,good:[].concat(j.good||[]),fix:[].concat(j.fix||[],j.feedback||[]),spoken:String(j.reply||''),text:String(st.text||'')};
if(exRun===run&&exMod===moduleName&&exIndex===taskIndex){
$('examfeedback').textContent='Transkrip: '+st.text+'\n\nPartner AI: '+reply+(j.feedback?'\n\nKoreksi: '+j.feedback:'')+'\n\nSkor sementara: '+score+'/100'+(j.good&&j.good.length?'\n\nBagus: '+j.good.join(' · '):'')+(j.fix&&j.fix.length?'\nPerbaikan: '+j.fix.join(' · '):'')+'\n\n🎙️ Rekam lagi untuk melanjutkan.';
if(reply)await say(reply);$('examrecord').textContent='🎤 Bicara lagi dengan AI';$('examnextrow').hidden=false;
}
}else{
if(exRun===run&&exMod===moduleName&&exIndex===taskIndex)$('examfeedback').textContent='Transkrip: '+st.text;
await examScore(st.text,taskIndex,moduleName,answerSet,run);
}
}catch(e){if(exRun===run&&exMod===moduleName&&exIndex===taskIndex)$('examfeedback').textContent=e.message||'Gagal memproses rekaman.';}
};
reader.readAsDataURL(blob);
};
r.start();$('examrecord').textContent='⏹ Selesai merekam';$('examfeedback').textContent='Sedang merekam… Tekan tombol lagi jika selesai.';
setTimeout(()=>{if(r.state==='recording')r.stop();},(t.sec||90)*1000);
}catch(e){
if(stream)stream.getTracks().forEach(x=>x.stop());exRec=null;
if(exRun===run&&exMod===moduleName&&exIndex===taskIndex)$('examfeedback').textContent=e.message||'Mikrofon tidak bisa diakses. Periksa izin mikrofon browser.';
}finally{
exMicPending=false;$('examrecord').disabled=false;
}
};

const b1PrepLoader=document.createElement('script');b1PrepLoader.src='/b1-prep.js';b1PrepLoader.async=true;document.body.appendChild(b1PrepLoader);
