const $=id=>document.getElementById(id);
const cart=new Set();
let filter='all', limit=12;

$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('show'));
$('nav').onclick=()=>{$('nav').classList.remove('show');$('menu').setAttribute('aria-expanded',false)};
$('year').textContent=new Date().getFullYear();

const foto=p=>p.i?`<img src="${p.i}" alt="" loading="lazy">`:`<span class="kosong">${p.n[0]}</span>`;
const status=p=>p.h?'Bersertifikat halal':'Belum bersertifikat halal';
const tombol=i=>`<button class="add ${cart.has(i)?'on':''}" data-add="${i}">${cart.has(i)?'Ditambahkan ✓':'Tambah'}</button>`;

function render(){
  const q=$('cari').value.toLowerCase().trim();
  const hasil=PRODUK.map((p,i)=>[p,i]).filter(([p])=>
    (filter==='all'||p.h===(filter==='h'))&&`${p.n} ${p.l} ${p.m}`.toLowerCase().includes(q));
  $('jumlah').textContent=hasil.length?`${hasil.length} bahan ditemukan`:'Bahan tidak ditemukan. Hubungi kami untuk pengadaan khusus.';
  $('grid').innerHTML=hasil.slice(0,limit).map(([p,i])=>
    `<article class="card"><button class="open" data-open="${i}">${foto(p)}<h3>${p.n}</h3><i>${p.l}</i><small>${status(p)}</small></button>${tombol(i)}</article>`).join('');
  $('lagi').hidden=hasil.length<=limit;
  $('bar').hidden=!cart.size;
  $('bar').textContent=`Daftar pesanan (${cart.size})`;
}

function detail(i){
  const p=PRODUK[i];
  $('detail').innerHTML=`${p.i?foto(p):''}<h3>${p.n}</h3><p><i>${p.l}</i></p><p>${p.m}</p><p><small>${status(p)}</small></p>${tombol(i)} <button class="close">Tutup</button>`;
  $('detail').showModal();
}

function pesanan(){
  const items=[...cart];
  $('list').innerHTML=items.map(i=>`<li>${PRODUK[i].n}<button data-del="${i}">Hapus</button></li>`).join('')||'<li>Daftar masih kosong.</li>';
  const teks=`Halo PT. Rosalie Nusantara Supply, saya ${$('nama').value||'(nama)'} ingin memesan:\n`+
    items.map((i,n)=>`${n+1}. ${PRODUK[i].n} - jumlah: ... kg`).join('\n');
  $('wa').href='https://wa.me/6285894449492?text='+encodeURIComponent(teks);
  $('mail').href='mailto:satriaguswineka@gmail.com?subject=Pemesanan%20bahan%20baku&body='+encodeURIComponent(teks);
}

document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b)return;
  const d=b.dataset;
  if(d.open)detail(+d.open);
  if(d.add){const i=+d.add;cart.has(i)?cart.delete(i):cart.add(i);render();if($('detail').open){$('detail').close();}}
  if(d.del){cart.delete(+d.del);render();pesanan()}
  if(d.f){filter=d.f;limit=12;document.querySelectorAll('[data-f]').forEach(x=>x.classList.toggle('on',x===b));render()}
  if(b.id==='lagi'){limit+=24;render()}
  if(b.id==='bar'){pesanan();$('order').showModal()}
  if(b.classList.contains('close'))b.closest('dialog').close();
});
$('cari').oninput=()=>{limit=12;render()};
$('nama').oninput=pesanan;

PRODUK.map((p,i)=>[p,i]).filter(([p])=>p.i).filter((_,n)=>n%6===0).slice(0,9).forEach(([p,i])=>{
  const img=Object.assign(new Image(),{src:p.i,alt:p.n,title:p.n,tabIndex:0});
  img.onclick=()=>detail(i);
  img.onkeydown=e=>{if(e.key==='Enter')detail(i)};
  $('jars').append(img);
});

const links=[...document.querySelectorAll('nav a')];
const obs=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id));
}),{rootMargin:'-40% 0px -55%'});
document.querySelectorAll('main section').forEach(s=>obs.observe(s));
render();
