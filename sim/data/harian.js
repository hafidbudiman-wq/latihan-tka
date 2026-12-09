/* Latihan Harian – 30 soal per hari (10 Matematika, 10 Bahasa Indonesia, 10 Bahasa Inggris).
   Soal diambil dari semua paket simulasi (sim/data) dan bank Latihan Per Bagian.
   Susunan soal tiap tanggal selalu sama (tidak acak ulang saat dibuka lagi), dan soal tidak
   berulang sampai seluruh bank soal mata pelajaran itu terpakai.
   Menambah paket simulasi baru: cukup tambahkan id-nya di SUMBER.sim di bawah. */
(function(){
const SUMBER={
  Matematika:{n:10,sim:['mtk-3','mtk-4','mtk-5','mtk-6','mtk-asas-1','mtk-asas-2'],bank:['../matematika/latihan-per-bagian/',['soal.js','tambah.js','hots.js','statistik.js']]},
  'Bahasa Indonesia':{n:10,sim:['bi-1','bi-2','bi-3','bi-4','bi-5','bi-6','bi-7','bi-8','bi-asas-1','bi-asas-2'],bank:['../bahasa-indonesia/latihan-per-bagian/',['soal.js','sulit.js','tambah.js']]},
  'Bahasa Inggris':{n:10,sim:['en-1','en-2'],bank:['../bahasa-inggris/latihan-per-bagian/',['soal.js','sulit.js','tambah.js']]}
};
const MULAI=Date.UTC(2026,11,8); /* hari ke-0 = 8 Desember 2026 */
const KEY='tka-harian-hasil';
const pad=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const HARI=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'],BLN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
function seeded(str){let h=2166136261;for(const ch of str)h=Math.imul(h^ch.charCodeAt(0),16777619);return()=>{h^=h<<13;h^=h>>>17;h^=h<<5;return((h>>>0)%10000)/10000}}
function shuffle(a,seed){const r=seeded(seed);for(let j=a.length-1;j>0;j--){const k=Math.floor(r()*(j+1));[a[j],a[k]]=[a[k],a[j]]}return a}
function acakOpsi(q,seed){if(q.t!=='pg'||q.figOpt)return;const ix=shuffle(q.o.map((_,j)=>j),seed);q.o=ix.map(j=>q.o[j]);q.ans=ix.indexOf(q.ans)}
const ambil=u=>fetch(u,{cache:'no-cache'}).then(r=>{if(!r.ok)throw u;return r.text()});
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
function store(v){try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}

/* tanggal yang dipilih (?d=YYYY-MM-DD), default hari ini */
const prm=new URLSearchParams(location.search).get('d');
const hariIni=new Date();hariIni.setHours(0,0,0,0);
let tgl=hariIni;
if(/^\d{4}-\d{2}-\d{2}$/.test(prm||'')){const [y,m,d]=prm.split('-').map(Number);const t=new Date(y,m-1,d);if(t<=hariIni&&Date.UTC(y,m-1,d)>=MULAI)tgl=t}
const tglIso=iso(tgl);
const hariKe=Math.round((Date.UTC(tgl.getFullYear(),tgl.getMonth(),tgl.getDate())-MULAI)/864e5);

/* satu "unit" = 1 soal, atau maksimal 3 soal berurutan dari teks bacaan yang sama */
async function unitMapel(nama,cfg){
  const units=[],teks={};
  for(const id of cfg.sim){
    let P;try{P=new Function(await ambil('data/'+id+'.js')+';return PAKET;')()}catch(e){continue}
    const qs=P.soal.map((q,i)=>{q=Object.assign({},q);if(P.acak)acakOpsi(q,P.id+i);if(q.teks){teks[id+':'+q.teks]=P.teks[q.teks];q.teks=id+':'+q.teks}q.src=id+'#'+i;return q});
    let i=0;while(i<qs.length){if(!qs[i].teks){units.push([qs[i]]);i++;continue}const u=[qs[i]];i++;while(i<qs.length&&qs[i].teks===u[0].teks&&u.length<3){u.push(qs[i]);i++}units.push(u)}
  }
  try{
    const src=(await Promise.all(cfg.bank[1].map(f=>ambil(cfg.bank[0]+f)))).join('\n;\n');
    const B=new Function(src+';return {TOPIK,BARU:typeof BARU!=="undefined"?BARU:{}};')();
    B.TOPIK.forEach(t=>{const semua=t.soal.concat(B.BARU[t.id]||[]);semua.forEach((s,i)=>{if(!s||!s.q||!s.o)return;
      const q={t:s.t,q:s.q,o:s.o.slice(),ans:Array.isArray(s.ans)?s.ans.slice():s.ans,sub:t.nama,fig:s.fig,figOpt:s.figOpt,label:s.label,
        bh:[s.langkah,s.cepat?`<br><b>⚡ Cara cepat:</b> ${s.cepat}`:''].filter(Boolean).join('')||s.simpel||s.logika||'',src:'bank:'+t.id+'-'+i};
      acakOpsi(q,t.id+'-'+i);units.push([q])})});
  }catch(e){}
  return {units:shuffle(units,'harian-'+nama),teks};
}
/* lewati unit-unit hari sebelumnya supaya soal tidak berulang */
function pilih(units,n,hari){
  let p=0,out=[];
  for(let d=0;d<=hari;d++){out=[];let c=0;while(c<n){const u=units[p%units.length];p++;const ambilN=Math.min(u.length,n-c);out.push(...u.slice(0,ambilN));c+=ambilN}}
  return out;
}
function riwayatHTML(){
  const h=load();let streak=0;const d=new Date(hariIni);if(!h[iso(d)])d.setDate(d.getDate()-1);while(h[iso(d)]){streak++;d.setDate(d.getDate()-1)}
  const chips=[];for(let i=6;i>=0;i--){const x=new Date(hariIni);x.setDate(x.getDate()-i);if(Date.UTC(x.getFullYear(),x.getMonth(),x.getDate())<MULAI)continue;const k=iso(x),r=h[k];
    chips.push(`<a href="?p=harian&d=${k}" style="flex:1;min-width:58px;text-decoration:none;text-align:center;border-radius:12px;padding:8px 4px;font-size:12px;font-weight:700;${k===tglIso?'outline:3px solid var(--c);':''}background:${r?(r.nilai>=70?'#d3f9d8':'#fff3bf'):'#f1f3f5'};color:#1e2240">${HARI[x.getDay()].slice(0,3)}<br>${x.getDate()}<br>${r?r.nilai:'–'}</a>`)}
  return `<div class="card"><b>📅 Riwayat Latihan Harian</b><div style="display:flex;gap:10px;align-items:center;margin:8px 0"><span style="font-size:30px">🔥</span><div><b style="font-size:20px">${streak} hari</b><div class="small">berturut-turut · total ${Object.keys(h).length} hari latihan</div></div></div>
  <div style="display:flex;gap:6px;flex-wrap:wrap">${chips.join('')}</div><div class="small" style="margin-top:8px">Angka = nilai. Hijau ≥ 70 · Kuning &lt; 70 · Abu-abu = belum dikerjakan. Ketuk hari sebelumnya untuk mengerjakan soal yang terlewat.</div></div>`;
}

window.PAKET_PROMISE=(async()=>{
  const nama=Object.keys(SUMBER);const data=await Promise.all(nama.map(m=>unitMapel(m,SUMBER[m])));
  const soal=[],teks={};
  data.forEach((d,b)=>{Object.assign(teks,d.teks);pilih(d.units,SUMBER[nama[b]].n,hariKe).forEach(q=>soal.push(Object.assign({},q,{b})))});
  const lbl=`${HARI[tgl.getDay()]}, ${tgl.getDate()} ${BLN[tgl.getMonth()]} ${tgl.getFullYear()}`;
  return {id:'harian-'+tglIso,mapel:'Latihan Harian',tag:'Latihan Harian · Kelas 6 SD',judul:'Latihan Harian '+lbl,
    ket:`30 soal campuran: ${nama.map(m=>SUMBER[m].n+' '+m).join(', ')}. Soal berganti setiap hari dan tidak berulang sampai semua soal terpakai (bank soal: ${nama.map((m,i)=>m+' '+data[i].units.reduce((a,u)=>a+u.length,0)).join(' · ')}).`,
    waktu:60,warna:['#e8590c','#ff922b','#fff4e6'],bagian:nama,teks,soal,
    homeExtra:riwayatHTML(),
    onResult:(nilai,benar,dijawab)=>{if(dijawab<15)return;const h=load();const lama=h[tglIso];if(!lama||nilai>lama.nilai)h[tglIso]={nilai,benar};store(h)}};
})();
})();
