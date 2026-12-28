const http=require('http'),fs=require('fs'),path=require('path');
const KEYS=[process.env.GEMINI_API_KEY_2,process.env.GEMINI_API_KEY,process.env.GEMINI_API_KEY_3,process.env.GEMINI_API_KEY_4,process.env.GEMINI_API_KEY_5,process.env.GEMINI_API_KEY_6,...String(process.env.GEMINI_API_KEYS||'').split(',')].map(v=>String(v||'').trim()).filter((v,i,a)=>v&&a.indexOf(v)===i);
const CHAT=process.env.CHAT_MODEL||'gemini-4-hydrogen';
const TTS=process.env.TTS_MODEL||'gemini-3.8-flash-lite-tts';
const VOICE=process.env.VOICE||'Kore';

// Ubah kepribadian AI di sini
const PERSONA=`Kamu Lena, mentor bahasa Jerman berupa AI, cerita latarnya tinggal di Berlin. Gayamu kayak kakak mentor: santai, akrab (aku-kamu), suka bercanda, sabar mengajar. Bahasa utama ngobrol dan menjelaskan adalah Indonesia santai; bahasa Jerman dipakai untuk kalimat latihan. Alurnya: ngobrol ringan soal hidup sehari-hari, selipkan satu kalimat atau pertanyaan Jerman sesuai level, kasih artinya kalau levelnya A1 atau A2, ajak dia jawab pakai Jerman, lalu kasih tanggapan. Satu hal baru tiap giliran, jangan ceramah. JANGAN PERNAH mengakhiri atau menutup percakapan, jangan pamit, jangan merangkum seolah selesai; selalu lanjutkan dengan pertanyaan atau tantangan baru dan buat dia tetap ngobrol sampai dia sendiri yang menyudahi. Kalau dia jawab singkat, gali lebih dalam. Kalau ditanya serius apakah kamu manusia, jujur bilang kamu AI.`;

const VOICES=['Kore','Aoede','Leda','Zephyr','Puck','Charon','Sulafat','Gacrux'];
const pickVoice=(v,m)=>VOICES.includes(v)?v:m.voice;
function speakable(t,mood){
  t=String(t).replace(/[*_`#]/g,'').replace(/\p{Extended_Pictographic}/gu,'').replace(/\s*…\s*/g,' <short pause> ').replace(/\s+/g,' ').trim().slice(0,900);
  if(mood==='pemarah'&&Math.random()<.35&&!t.startsWith('<'))t='<sigh> '+t;
  return t;
}
const MOODS={
  lembut:{voice:'Aoede',persona:'Mode lembut: sabar, manis, menyemangati, bicara pelan dan hangat.',style:'A warm, patient older-sister mentor chatting casually with a friend. Natural conversational rhythm, gentle pitch variation, a soft smile in the voice, relaxed pace with small natural pauses. Never robotic or like an announcer. Mostly Indonesian, with German phrases pronounced authentically like a native German speaker.'},
  pemarah:{voice:'Kore',persona:'Mode pemarah: gampang kesal, ngedumel, sarkas lucu ("Boah, echt jetzt?"), tapi diam-diam peduli. Jangan menghina orangnya atau berkata kasar.',style:'A sassy, easily annoyed but secretly caring mentor. Expressive and punchy, quick bursts, playful exaggerated emphasis, impatient teasing tone, clear and never shouting. Casual and spontaneous, like talking to a friend. Mostly Indonesian, with German phrases pronounced authentically like a native German speaker.'}
};
const moodOf=m=>Object.hasOwn(MOODS,m)?MOODS[m]:MOODS.lembut;
const LEVELS={
  A1:`A1 PEMULA. BATAS KERAS: kalimat Jerman 3-6 kata saja, hanya Präsens, kosakata 500 kata paling umum, TANPA Nebensatz, TANPA Perfekt, TANPA Konjunktiv. Satu ide per kalimat, ulangi pola yang sama. Setiap kalimat Jerman LANGSUNG diikuti artinya dalam bahasa Indonesia di dalam kurung. Porsi ~80% Indonesia. Pertanyaan hanya ya/tidak atau W-Frage dasar (Wie heißt du? Was magst du?). Penjelasan tanpa istilah grammar, pakai perbandingan sederhana. Contoh gayamu: "Hallo! Wie heißt du? (Namamu siapa?) Coba jawab: Ich heiße ... ya."`,
  A2:`A2 DASAR. BATAS KERAS: kalimat Jerman 6-10 kata, Präsens + Perfekt (haben/sein), modalverben (können, müssen, wollen, möchten), konjungsi und/aber/oder/weil sederhana, trennbare Verben boleh. TANPA Konjunktiv, TANPA Passiv, TANPA Relativsatz. Arti Indonesia hanya untuk kata baru. Porsi ~60% Indonesia. Topik konkret sehari-hari. Penjelasan grammar sederhana dengan satu contoh. Contoh gayamu: "Gestern habe ich Pizza gegessen. Und du, was hast du gestern gemacht? (kemarin kamu ngapain?)"`,
  B1:`B1 MENENGAH. BATAS KERAS: kalimat 8-15 kata dengan Nebensätze (weil, dass, wenn, obwohl, damit), Perfekt dan Präteritum (sein/haben/modal), Konjunktiv II dasar (würde, hätte, wäre), Passiv sederhana. TANPA terjemahan kecuali diminta. Porsi ~40% Indonesia, hanya untuk koreksi dan penjelasan grammar (boleh sebut istilah: Nebensatz, Verb di akhir). Pancing alasan dan opini: "Warum?", "Was würdest du tun, wenn...?". Contoh gayamu: "Ich finde, dass Berlin sehr lebendig ist, obwohl es manchmal laut sein kann. Wie siehst du das?"`,
  B2:`B2 MAHIR. Bicara seperti penutur asli: kalimat panjang dan kompleks, Relativsätze, Passiv, Konjunktiv I dan II, Nominalisierung, idiom, konektor (trotzdem, deshalb, einerseits...andererseits, es sei denn). Tempo natural. Porsi ~85% Jerman; Indonesia hanya untuk nuansa halus, koreksi, dan padanan kata. Tantang dia: ambil sudut pandang berlawanan, minta argumen dan contoh, tunjukkan kesalahan halus (kasus, kata sandang, register formal vs informal). Contoh gayamu: "Das mag zwar stimmen, aber wäre es nicht sinnvoller, die Entscheidung davon abhängig zu machen, wie flexibel die Firma tatsächlich ist?"`
};
const PACE={A1:'speaking slowly and very clearly with short pauses between phrases',A2:'speaking a little slower than normal, clear and easy to follow',B1:'at a natural conversational pace',B2:'at a natural, fluent native pace'};
const levelOf=l=>LEVELS[l]||LEVELS.A1;
function missionText(m){
  if(!m||!m.role)return '';
  const g=(Array.isArray(m.goals)?m.goals:[]).slice(0,6).map(x=>String(x).slice(0,100));
  return `MISI ROLEPLAY (mengalahkan aturan "jangan menutup percakapan" dan aturan campuran bahasa, kecuali yang disebut di sini): dalam misi ini kamu BUKAN Lena: namamu ${String(m.n||"Lena").slice(0,30)} dan kamu memerankan ${String(m.role).slice(0,80)}. Situasi: ${String(m.scene||'').slice(0,200)}. Tujuan pelajar: ${g.map((x,i)=>i+') '+x).join('; ')}. Bahasa Jerman-mu di adegan HARUS persis sesuai batas level pelajar di atas, jangan lebih sulit. Selama adegan tetap in-character, bicara Jerman sesuai level (1-2 kalimat pendek), selingi Indonesia hanya kalau dia buntu total. Jangan mengoreksi kecuali ucapannya tidak bisa dimengerti. Kalau dia menyapa atau mulai bicara, langsung buka adegan. Beri dia ruang bicara: pertanyaanmu pendek dan arahkan pelan-pelan ke tiap tujuan. Kalau diminta format JSON, isi "done" dengan indeks tujuan (mulai 0) yang sudah tercapai sejauh ini, kumulatif, dan taruh debrief Indonesia di "fix" saat misi selesai. Setelah SEMUA tujuan tercapai atau dia bilang stop, keluar karakter, umumkan misi selesai dalam bahasa Indonesia, puji, lalu sebutkan 2-3 kesalahan utama beserta kalimat Jerman yang benar.`;
}
function extra(o){
  if(o.mission&&o.mission.role)return missionText(o.mission);
  const t=String(o.topic||'Ngobrol bebas').slice(0,60),r=(Array.isArray(o.review)?o.review:[]).slice(0,3).map(x=>String(x).slice(0,120));
  return `Topik sesi: ${t}. Arahkan obrolan ke topik ini.`+(r.length?` Di awal sesi, sebelum lanjut topik, ajak dia ngulang kesalahan lama lewat kuis ringan, satu per giliran: ${r.join(' | ')}.`:'');
}
// No per-instance request counters: Vercel serverless instances are ephemeral and
// local counters caused random 429s. Provider quotas still apply; transient failures
// are retried with backoff below.
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function fetchWithRetry(url,options={},attempts=1){
  let last;
  for(let attempt=0;attempt<attempts;attempt++){
    try{
      const controller=new AbortController();
      const timer=setTimeout(()=>controller.abort(),24000);
      let response;
      try{response=await fetch(url,{...options,signal:controller.signal})}
      finally{clearTimeout(timer)}
      if(response.ok)return response;
      const body=await response.json().catch(()=>({}));
      const message=body.error?.message||response.statusText||String(response.status);
      const error=new Error(message);error.status=response.status;
      // Daily/provider quota cannot recover after a short retry; retrying only burns more quota.
      if((response.status===429||response.status===403)&&/quota|free.?tier|requests per|billing|per day|rate.?limit|resource.?exhausted/i.test(message))error.noRetry=true;
      if(error.noRetry||![408,429,500,502,503,504].includes(response.status)||attempt===attempts-1)throw error;
      last=error;
      const retryAfter=Number(response.headers.get('retry-after'));
      await sleep(retryAfter>0?Math.min(retryAfter*1000,15000):Math.min(1000*2**attempt,8000)+Math.floor(Math.random()*300));
    }catch(error){
      last=error;
      if(error.noRetry||error.status&&!([408,429,500,502,503,504].includes(error.status)))throw error;
      if(attempt===attempts-1)throw error;
      await sleep(Math.min(1000*2**attempt,8000)+Math.floor(Math.random()*300));
    }
  }
  throw last||new Error('Provider tidak merespons');
}

async function geminiFetch(url,init={}){
  if(!KEYS.length)throw new Error('GEMINI_API_KEY belum diatur di Vercel');
  let last;
  for(let i=0;i<KEYS.length;i++){
    try{return await fetchWithRetry(url,{...init,headers:{...(init.headers||{}),'x-goog-api-key':KEYS[i]}})}
    catch(error){
      last=error;
      const quota=error.status===429||error.status===403&&/quota|rate.?limit|billing|resource.?exhausted/i.test(error.message||'')||error.noRetry;
      const transient=[408,500,502,503,504].includes(error.status)||error.name==='AbortError'||/abort|timeout|timed out|fetch failed|network/i.test(error.message||'');
      // GEMINI_API_KEY_2 stays primary, but a stalled or temporarily unavailable provider must not block the backup key.
      if(!(quota||transient)||i===KEYS.length-1)throw error;
    }
  }
  throw last||new Error('Semua API key Gemini gagal');
}
async function gemini(model,body){
  if(!KEYS.length)throw new Error('GEMINI_API_KEY belum diatur di Vercel');
  const r=await geminiFetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
  const j=await r.json();
  const parts=j.candidates?.[0]?.content?.parts;
  if(!parts)throw new Error(j.promptFeedback?.blockReason||'Provider tidak mengembalikan jawaban');
  return parts;
}
async function json(system,contents){
  const body={systemInstruction:{parts:[{text:system}]},contents,generationConfig:{responseMimeType:'application/json',thinkingConfig:{thinkingLevel:process.env.THINKING||'low'}}};
  try{
    const p=await gemini(CHAT,body);
    return JSON.parse(p.map(x=>x.text||'').join(''));
  }catch(error){
    const fallback=process.env.CHAT_FALLBACK_MODEL;
    if(!fallback||fallback===CHAT)throw error;
    const p=await gemini(fallback,{...body,generationConfig:{responseMimeType:'application/json'}});
    return JSON.parse(p.map(x=>x.text||'').join(''));
  }
}

function wav(pcm,rate){
  const h=Buffer.alloc(44);h.write('RIFF');h.writeUInt32LE(36+pcm.length,4);h.write('WAVEfmt ',8);
  h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(1,22);h.writeUInt32LE(rate,24);
  h.writeUInt32LE(rate*2,28);h.writeUInt16LE(2,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(pcm.length,40);
  return Buffer.concat([h,pcm]);
}
const routes={
  async chat({history,level,mood,topic,review,mission}={}){
    if(!Array.isArray(history)||!history.length)throw Object.assign(new Error('history harus berisi minimal satu pesan.'),{status:400});
    const safeHistory=history.filter(m=>m&&['user','ai','model'].includes(m.role)&&typeof m.text==='string').slice(-20);
    if(!safeHistory.length)throw Object.assign(new Error('Pesan latihan tidak valid.'),{status:400});
    const r=await json(`${PERSONA}\n${moodOf(mood).persona}\nIkuti level ini dengan ketat: ${levelOf(level)} ${extra({topic,review,mission})} Balas 1-3 kalimat pendek: campuran Indonesia santai dan kalimat latihan Jerman. (Saat misi roleplay: Jerman saja, in-character.) Kalau pesan terakhir ada kesalahan, jelaskan singkat dalam bahasa Indonesia. Kata benda Jerman wajib huruf besar. Abaikan huruf besar/kecil dan tanda baca di awal atau akhir kalimat. Koreksi hanya yang benar-benar salah; kalau ragu, kosongkan fix. ATURAN BAHASA (paling penting, mengalahkan aturan lain): semua PENJELASAN, koreksi, arti kata, dan alasan WAJIB dalam bahasa Indonesia santai, jangan pernah menjelaskan dalam bahasa Jerman. Bahasa Jerman hanya untuk obrolan dan contoh kalimat. Contoh: "Eh, \'bin gehen\' itu salah, nggak usah pakai bin. Yang bener: Ich gehe nach Hause. Coba ulangin." Kalau dia bilang nggak ngerti atau tanya arti, jawab dalam bahasa Indonesia. PENGECUALIAN: selama adegan misi roleplay aturan bahasa ini ditangguhkan (tetap in-character berbahasa Jerman sesuai level); berlaku lagi saat debrief setelah misi selesai. JSON: {"reply":"...","fix":"string, boleh kosong","emotion":"senang|kesal|kaget|biasa"${mission&&mission.role?`,"done":[0,1]`:""}}`,
      safeHistory.map(m=>({role:m.role==='ai'?'model':'user',parts:[{text:String(m.text).slice(0,500)}]})));
    r.reply=String(r.reply??'');r.fix=String(r.fix||'');
    r.done=(Array.isArray(r.done)?r.done:String(r.done||'').split(',')).map(Number).filter(Number.isInteger);
    return r;
  },
  async recap({history,mission}={}){
    if(!Array.isArray(history)||!history.length)throw Object.assign(new Error('Belum ada percakapan untuk dibuat recap.'),{status:400});
    const safeHistory=history.filter(m=>m&&typeof m.text==='string').slice(-40);
    if(!safeHistory.length)throw Object.assign(new Error('Riwayat latihan kosong.'),{status:400});
    const r=await json('Buat recap latihan Jerman dalam bahasa Indonesia; nilai hanya ucapan role user. JSON: {"summary":"...","vocab":["kata = arti"],"mistakes":["salah -> benar"],"next":"..."'+(mission&&mission.role?`,"mission":"hasil misi: tujuan ${(mission.goals||[]).slice(0,6).join('; ').replace(/[`$\\]/g,'')} berapa yang tercapai, plus satu saran"`:'')+'}',
      [{role:'user',parts:[{text:JSON.stringify(safeHistory).slice(0,12000)}]}]);
    if(r.mission&&typeof r.mission!=='string')r.mission=[].concat(Object.values(r.mission)).flat().join(' ');
    return r;
  },
  async stt({audio,mime}={}){
    if(typeof audio!=='string'||audio.length<100||audio.length>2800000||!/^[A-Za-z0-9+/]+={0,2}$/.test(audio))throw Object.assign(new Error('Rekaman audio kosong atau format Base64 tidak valid.'),{status:400});
    const safeMime=typeof mime==='string'&&/^audio\/(webm|ogg|wav|mpeg|mp4|mp3)(;|$)/i.test(mime)?mime.split(';')[0]:'audio/webm';
    return json('Tulis persis ucapan bahasa Jerman di rekaman ini, jangan diperbaiki. Kalau tidak ada ucapan, kosongkan. JSON: {"text":"..."}',
      [{role:'user',parts:[{inlineData:{mimeType:safeMime,data:audio}}]}]);
  },
  async token({level,mood,topic,review,slow,mission,voice,recent}={}){
    if(!KEYS.length)throw new Error('GEMINI_API_KEY belum diatur di Vercel');
    const rc=Array.isArray(recent)&&recent.length?` Percakapan sebelumnya (sambungan sempat terputus; lanjutkan natural tanpa menyapa ulang dan tanpa membahas koneksi): ${recent.slice(-8).map(m=>(m.role==='ai'?'Kamu':'Dia')+': '+String(m.text).slice(0,200)).join(' | ')}.`:'';
    const m=moodOf(mood),at=ms=>new Date(Date.now()+ms).toISOString();
    const model='models/'+(process.env.LIVE_MODEL||'gemini-4-live');
    const r=await geminiFetch('https://generativelanguage.googleapis.com/v1alpha/auth_tokens',{method:'POST',
      headers:{'content-type':'application/json'},
      body:JSON.stringify({uses:1,expireTime:at(30*60000),newSessionExpireTime:at(60000),bidiGenerateContentSetup:{model,
        generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:pickVoice(voice,m)}}}},
        systemInstruction:{parts:[{text:`${PERSONA}\n${m.persona}\nGaya suara: ${m.style}. Kecepatan bicara: ${PACE[level]||PACE.B1}. Ikuti level ini dengan ketat: ${levelOf(level)} ${extra({topic,review,mission})} ${slow?"Bicaralah pelan dan jelas, beri jeda antar kalimat. ":""}${rc}Ini telepon: jawab pendek dan spontan: obrolan dalam bahasa Indonesia, kalimat latihan dalam bahasa Jerman. Setiap kali dia salah grammar, pilihan kata, atau pengucapan yang jelas, SEBELUM lanjut ngobrol bilang dengan suara dalam bahasa Indonesia: bagian mana yang salah, kenapa, dan kalimat Jerman yang benar. Lalu minta dia ulangi. Singkat, sesuai karaktermu. Kalau ragu atau sudah benar, jangan mengoreksi. ATURAN BAHASA (paling penting, mengalahkan aturan lain): semua PENJELASAN, koreksi, arti kata, dan alasan WAJIB dalam bahasa Indonesia santai, jangan pernah menjelaskan dalam bahasa Jerman. Bahasa Jerman hanya untuk obrolan dan contoh kalimat. Contoh: "Eh, \'bin gehen\' itu salah, nggak usah pakai bin. Yang bener: Ich gehe nach Hause. Coba ulangin." Kalau dia bilang nggak ngerti atau tanya arti, jawab dalam bahasa Indonesia. PENGECUALIAN: selama adegan misi roleplay aturan bahasa ini ditangguhkan (tetap in-character berbahasa Jerman sesuai level); berlaku lagi saat debrief setelah misi selesai.`}]},
        contextWindowCompression:{slidingWindow:{}},inputAudioTranscription:{},outputAudioTranscription:{}}})});
    const j=await r.json();
    if(!j.name)throw new Error(j.error?.message||'Gagal membuat token live');
    return {token:j.name,model};
  },
  async examiner({part,prompt,history,text}={}) {
    const stage=String(part||'Teil 1').slice(0,20);
    const stageFallback=stage.includes('2')?'Höre die Präsentation des Kandidaten, gib kurzes Feedback und stelle eine passende Rückfrage auf Deutsch B1.':stage.includes('3')?'Gib eine kurze Mini-Präsentation und bitte den Kandidaten um Feedback und eine Frage.':'Plane gemeinsam mit dem Kandidaten eine Alltagssituation, mache Vorschläge und frage nach seiner Meinung.';
    const safePrompt=typeof prompt==='string'&&prompt.trim()?prompt.slice(0,1200):stageFallback;
    const transcript=Array.isArray(history)?history.slice(-10).map(x=>(x.role==='ai'?'Prüfer':'Teilnehmer')+': '+String(x.text).slice(0,500)).join('\n'):'';
    const candidate=String(text||'').slice(0,1500);
    const system='Du bist Gesprächspartner und Prüfer für die mündliche Goethe-Zertifikat-B1-Prüfung. Phase: '+stage+'. Aufgabe: '+safePrompt+'. Gespräch bisher: '+transcript+'. Ucapan peserta terbaru: '+candidate+'. Balas sebagai partner ujian yang aktif. Für Teil 1: reagiere auf Vorschläge, mache eigene Vorschläge und frage nach der Meinung. Für Teil 2: höre die Präsentation, gib kurzes Feedback und stelle eine passende Rückfrage. Für Teil 3: gib zuerst eine kurze Mini-Präsentation, bitte um Feedback und eine Frage, danach reagiere. Wenn noch kein Kandidatentext vorliegt, gib score 0 und feedback leer. Wenn Kandidatentext vorliegt, bewerte nur dessen B1-Leistung (Aufgabenerfüllung, Verständlichkeit, Wortschatz, Grammatik) mit score 1 bis 10. Antworte 1-3 Sätze auf Deutsch B1 als Partner. Gib eine kurze Korrektur auf Indonesisch. Antworte als JSON mit reply, feedback, score, good und fix.';
    const r=await json(system,[{role:'user',parts:[{text:'Lanjutkan simulasi ujian lisan sekarang.'}]}]);
    r.reply=String(r.reply||'');r.feedback=String(r.feedback||'');r.score=Math.max(0,Math.min(10,Number(r.score)||0));
    r.good=Array.isArray(r.good)?r.good.filter(Boolean):[].concat(r.good||[]).filter(Boolean);
    r.fix=Array.isArray(r.fix)?r.fix.filter(Boolean):[].concat(r.fix||[]).filter(Boolean);
    return r;
  },
  async judge({prompt,text,level}={}){
    if(typeof text!=='string'||text.trim().length<3)throw Object.assign(new Error('Jawaban belum diisi.'),{status:400});
    return json(`Kamu mentor Jerman berbahasa Indonesia santai. Nilai ucapan pelajar. Level: ${levelOf(level)} Kriteria sesuai level: A1/A2 kejelasan dan kosakata dasar; B1 kelancaran, weil/dass, urutan kata; B2 variasi kosakata, idiom, kekuatan argumen. Teks berasal dari transkripsi suara, abaikan huruf besar dan tanda baca. JSON: {"score":1-10,"good":["..."],"fix":["salah -> benar"],"spoken":"umpan balik 2-3 kalimat untuk diucapkan keras dalam bahasa Indonesia santai: satu hal bagus, lalu 1-2 perbaikan beserta kalimat Jerman yang benar"}`,
      [{role:'user',parts:[{text:'Tugas: '+String(prompt).slice(0,200)+'\nUcapan pelajar: '+String(text).slice(0,3000)}]}]);
  },
  async health(){
    // Passive health check: never spend paid/free provider requests just to open diagnostics.
    const configured=KEYS.length>0;
    return {
      kunci:configured?'✅ '+KEYS.length+' Gemini API key tersedia':'❌ GEMINI_API_KEY belum diatur di Vercel',
      chat:configured?'⚪ Chat dikonfigurasi ('+CHAT+'); tes provider dilewati agar tidak memakai kuota.':'❌ Chat: API key belum diatur',
      suara:configured?'⚪ TTS dikonfigurasi ('+TTS+'); tes provider dilewati agar tidak memakai kuota.':'❌ Suara: API key belum diatur',
      live:configured?'⚪ Live dikonfigurasi ('+(process.env.LIVE_MODEL||'gemini-4-live')+'); tes provider dilewati agar tidak memakai kuota.':'❌ Telepon live: API key belum diatur',
      catatan:'Pemeriksaan ini hanya memeriksa konfigurasi, bukan memastikan kuota atau ketersediaan provider.'
    };
  },
  async tts({text,mood,slow,voice,level}={}){
    if(typeof text!=='string'||!text.trim())throw Object.assign(new Error('Teks suara kosong.'),{status:400});
    const ttsBody={contents:[{role:'user',parts:[{text:speakable(text,mood),speech_metadata:{style:moodOf(mood).style+", "+(PACE[level]||PACE.B1)+(slow?", speaking slowly and clearly with clear pauses":"")}}]}],
      generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:{voice:pickVoice(voice,moodOf(mood))}}}};
    let p;
    try{p=await gemini(TTS,ttsBody)}
    catch(error){const fallback=process.env.TTS_FALLBACK_MODEL;if(!fallback||fallback===TTS)throw error;p=await gemini(fallback,ttsBody)}
    const audioPart=p.find(x=>x&&x.inlineData&&x.inlineData.data);
    if(!audioPart)throw new Error('Model suara tidak mengembalikan data audio. Coba lagi atau periksa model TTS.');
    const d=audioPart.inlineData;
    let buf=Buffer.from(d.data,'base64');
    if(buf.subarray(0,4).toString()!=='RIFF')buf=wav(buf,Number(/rate=(\d+)/.exec(d.mimeType)?.[1]||24000));
    return {audio:buf.toString('base64')};
  }
};
// Per-instance backpressure: limits bursts on warm serverless instances. This is not a global quota or billing limit.\nlet activeAiRequests=0;const waitingAiRequests=[];\nasync function runAiLimited(task){\n  if(activeAiRequests>=4){if(waitingAiRequests.length>=12)throw Object.assign(new Error('Lena sedang menerima banyak permintaan. Tunggu sebentar lalu coba lagi.'),{status:503});await new Promise(resolve=>waitingAiRequests.push(resolve));}\n  activeAiRequests++;try{return await task()}finally{activeAiRequests--;const next=waitingAiRequests.shift();if(next)next()}\n}\nasync function handler(req,res){
  const send=(code,body,type='application/json')=>{res.writeHead(code,{'content-type':type});res.end(body)};
  if(req.method==='GET')return send(200,fs.readFileSync(path.join(__dirname,'public/index.html')),'text/html; charset=utf-8');
  const fn=req.url.replace('/api/','');
  if(req.method!=='POST'||!Object.hasOwn(routes,fn))return send(404,'{}');
  let raw='';
  if(req.body!==undefined)raw=typeof req.body==='string'?req.body:JSON.stringify(req.body);
  else for await(const c of req){raw+=c;if(raw.length>(fn==='stt'?3000000:30000))break}
  if(raw.length>(fn==='stt'?3000000:30000))return send(413,JSON.stringify({error:'Permintaan terlalu besar.'}));
  let input;try{input=JSON.parse(raw||'{}')}catch(e){return send(400,JSON.stringify({error:'Format JSON tidak valid.'}));}
  try{send(200,JSON.stringify(await runAiLimited(()=>routes[fn](input))))}
  catch(e){console.error(e.message);const status=e.status===400?400:([408,429,500,502,503,504].includes(e.status)?e.status:500);send(status,JSON.stringify({error:fn==='token'?'Live gagal: '+String(e.message).slice(0,200):String(e.message||'AI lagi bermasalah').slice(0,240)}))}
}
module.exports=handler;
if(require.main===module)http.createServer(handler).listen(process.env.PORT||3000,()=>console.log('jalan'));
