/* Dedicated verb-conjugation explorer for the v5 workbook. */
(()=>{'use strict';
const root=document.getElementById('b1vocab-root');if(!root)return;
const host=document.createElement('section');host.id='conjugation-explorer';host.style.cssText='margin-top:18px;border-top:1px solid #e3ebe5;padding-top:16px;color:#18231f;font-family:Inter,system-ui,sans-serif';
host.innerHTML=`
<style>
#conjugation-explorer .ce-head{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between}
#conjugation-explorer .ce-tabs{display:flex;gap:7px;flex-wrap:wrap;margin:12px 0}
#conjugation-explorer button,#conjugation-explorer input,#conjugation-explorer select{font:inherit;border:1px solid #dce5df;border-radius:10px;background:#fff;color:#18231f;padding:10px}
#conjugation-explorer button{cursor:pointer}#conjugation-explorer button.active,#conjugation-explorer .ce-primary{background:#087c55;color:white;border-color:#087c55}
#conjugation-explorer .ce-tools{display:grid;grid-template-columns:minmax(180px,2fr) 1fr 1fr;gap:8px;margin:12px 0}
#conjugation-explorer input{width:100%;box-sizing:border-box}
#conjugation-explorer .ce-grid{display:grid;gap:9px}
#conjugation-explorer .ce-card{background:white;border:1px solid #e1e9e3;border-radius:14px;padding:14px}
#conjugation-explorer .ce-card h4{margin:0 0 5px;font-size:17px}
#conjugation-explorer .ce-meta{font-size:12px;color:#66766c}
#conjugation-explorer .ce-forms{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:12px 0}
#conjugation-explorer .ce-form{background:#f3f8f5;border:1px solid #e1ebe4;border-radius:10px;padding:10px;min-width:0}
#conjugation-explorer .ce-form small{display:block;color:#64736b;font-size:11px;margin-bottom:5px}
#conjugation-explorer .ce-form b{overflow-wrap:anywhere}
#conjugation-explorer .ce-example{background:#f8faf9;border-radius:10px;padding:10px;margin-top:9px;line-height:1.5}
#conjugation-explorer .ce-pager{display:flex;justify-content:space-between;align-items:center;margin:12px 0;font-size:13px;color:#64736b}
#conjugation-explorer .ce-empty{padding:22px;text-align:center;color:#64736b}
@media(max-width:560px){#conjugation-explorer .ce-tools{grid-template-columns:1fr 1fr}#conjugation-explorer .ce-tools input{grid-column:1/-1}#conjugation-explorer .ce-forms{grid-template-columns:1fr}}
</style>
<div class="ce-head"><div><h3 style="margin:0">Konjugasi Verben</h3><div class="ce-meta">Data konjugasi dari Excel v5 · bentuk, arti, level, dan contoh.</div></div><div class="ce-meta" id="ce-count">Memuat data…</div></div>
<div class="ce-tabs"><button class="active" data-kind="all">Semua verba</button><button data-kind="Regular">Regelmäßig</button><button data-kind="Irregular">Unregelmäßig</button></div>
<div class="ce-tools"><input id="ce-q" type="search" placeholder="Cari infinitif atau arti Indonesia…"><select id="ce-level"><option value="">Semua level</option><option>A1</option><option>A2</option><option>B1</option><option>B2</option><option>C1</option></select><select id="ce-type"><option value="">Semua tipe</option><option value="Regular">Regelmäßig</option><option value="Irregular">Unregelmäßig</option></select></div>
<div id="ce-results" class="ce-grid"><div class="ce-empty">Menyiapkan database konjugasi…</div></div>
<div class="ce-pager"><button id="ce-prev">← Sebelumnya</button><span id="ce-page">—</span><button id="ce-next">Berikutnya →</button></div>`;
root.append(host);
const $=s=>host.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let data=[],page=0,kind='all';const size=12;
function splitForms(s){const a=String(s||'').split('/').map(x=>x.trim());return [a[0]||'—',a[1]||'—',a[2]||'—']}
function render(){
 const q=$('#ce-q').value.trim().toLocaleLowerCase('id'),level=$('#ce-level').value,type=$('#ce-type').value;
 const list=data.filter(v=>(kind==='all'||v.type===kind)&&(!type||v.type===type)&&(!level||v.level===level)&&(!q||[v.word,v.meaning,v.forms,v.example,v.translation].join(' ').toLocaleLowerCase('id').includes(q)));
 const pages=Math.max(1,Math.ceil(list.length/size));page=Math.min(page,pages-1);
 $('#ce-count').textContent=data.length.toLocaleString('id-ID')+' verba tersedia';
 $('#ce-page').textContent=(page+1)+' / '+pages+' · '+list.length+' hasil';
 $('#ce-prev').disabled=page===0;$('#ce-next').disabled=page>=pages-1;
 $('#ce-results').innerHTML=list.slice(page*size,(page+1)*size).map(v=>{
 const f=splitForms(v.forms);
 return '<article class="ce-card"><div class="ce-meta">'+esc(v.type==='Irregular'?'Unregelmäßig':'Regelmäßig')+' · '+esc(v.level||'Level tidak tercantum')+'</div><h4>'+esc(v.word)+'</h4><div>'+esc(v.meaning)+'</div><div class="ce-forms"><div class="ce-form"><small>Präsens · er/sie/es</small><b>'+esc(f[0])+'</b></div><div class="ce-form"><small>Präteritum</small><b>'+esc(f[1])+'</b></div><div class="ce-form"><small>Perfekt</small><b>'+esc(f[2])+'</b></div></div>'+(v.example?'<div class="ce-example"><b>Beispiel</b><br>'+esc(v.example)+(v.translation?'<br><span class="ce-meta">'+esc(v.translation)+'</span>':'')+'</div>':'')+'</article>';
 }).join('')||'<div class="ce-empty">Tidak ada verba yang cocok dengan pencarian ini.</div>';
}
host.querySelectorAll('[data-kind]').forEach(b=>b.addEventListener('click',()=>{kind=b.dataset.kind;host.querySelectorAll('[data-kind]').forEach(x=>x.classList.toggle('active',x===b));page=0;render()}));
['ce-q','ce-level','ce-type'].forEach(id=>$('#'+id).addEventListener(id==='ce-q'?'input':'change',()=>{page=0;render()}));
$('#ce-prev').onclick=()=>{page--;render()};$('#ce-next').onclick=()=>{page++;render()};
function loadRows(rows){
 const dict=window.SPRICH_WORTSCHATZ_DATABASE||{};
 const all=Object.values(dict).flatMap(v=>Array.isArray(v)?v:[]);
 const byWord=new Map(all.map(v=>[String(v.Deutsch||v['Bahasa Jerman']||'').toLocaleLowerCase('de'),v]));
 data=(Array.isArray(rows)?rows:[]).map(v=>{const d=byWord.get(v.word.toLocaleLowerCase('de'))||{};return {...v,meaning:d['Bahasa Indonesia']||d['Arti Bahasa Indonesia']||'',level:d.Level||d.Level||'',example:d['Contoh DE']||d['Contoh Kalimat (DE)']||'',translation:d['Contoh ID']||d['Terjemahan Contoh (ID)']||''}});render();
}
if(Array.isArray(window.SPRICH_KONJUGASI_DATABASE))loadRows(window.SPRICH_KONJUGASI_DATABASE);
else document.addEventListener('sprich:konjugasi-ready',()=>loadRows(window.SPRICH_KONJUGASI_DATABASE),{once:true});
})();