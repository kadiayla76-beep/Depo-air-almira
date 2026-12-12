// ====== PENGATURAN (ubah sesuai depo Anda) ======
var CFG={wa:"6282244423664",buka:5,tutup:17};
var P=[
{id:"isi-antar",n:"Isi Ulang Galon 19L",p:5000,d:"Antar ke rumah"},
{id:"isi-bawa",n:"Isi Ulang Galon 19L",p:4000,d:"Bawa galon ke rumah"},
{id:"baru",n:"Galon (baru) + Isi ulang",p:10000,d:"Galon baru beserta isi ulang"},
];
var Q={};
function rp(n){return "Rp"+n.toLocaleString("id-ID")}
function $(i){return document.getElementById(i)}

var box=$("products");
P.forEach(function(x){
  Q[x.id]=0;
  var c=document.createElement("div");c.className="card";
  c.innerHTML="<h3>"+x.n+"</h3><p>"+x.d+"</p><div class='price'>"+rp(x.p)+"</div>"+
  "<div class='qty'><button aria-label='Kurangi' data-i='"+x.id+"' data-d='-1'>−</button><span id='q-"+x.id+"'>0</span><button aria-label='Tambah' data-i='"+x.id+"' data-d='1'>+</button></div>";
  box.appendChild(c);
});
box.addEventListener("click",function(e){
  var b=e.target.closest("button");if(!b)return;
  var i=b.dataset.i;Q[i]=Math.max(0,Q[i]+Number(b.dataset.d));
  $("q-"+i).textContent=Q[i];hitung();
});

function hitung(){
  var sub=0,lines=[];
  P.forEach(function(x){if(Q[x.id]>0){sub+=Q[x.id]*x.p;lines.push(Q[x.id]+" × "+x.n)}});
  var antar=$("mode").value==="antar";
 
  $("sum").innerHTML=lines.length?"<div style='width:100%'>"+lines.map(function(l){return "<div>"+l+"</div>"}).join("")+"</div>":"Belum ada produk dipilih.";
$("total").textContent=rp(sub);
$("alamatBox").style.display=antar?"block":"none";
return {sub:sub,lines:lines,antar:antar};
}
$("mode").addEventListener("change",hitung);

$("kirim").addEventListener("click",function(){
  var h=hitung(),err=$("err"),nama=$("nama").value.trim(),hp=$("hp").value.trim(),al=$("alamat").value.trim();
  var m="";
  if(!h.lines.length)m="Pilih minimal satu produk.";
  else if(!nama)m="Nama wajib diisi.";
  else if(!/^[0-9+\s-]{9,15}$/.test(hp))m="Nomor HP tidak valid.";
  else if(h.antar&&!al)m="Alamat wajib diisi untuk pengantaran.";
  err.style.display=m?"block":"none";err.textContent=m;if(m)return;
  var t="Halo Depo Air Minum Almira, saya mau pesan:\n"+h.lines.join("\n")+
 "\n\nTotal: "+rp(h.sub)+
 "\nNama: "+nama+"\nHP: "+hp+"\nPengambilan: "+(h.antar?"Diantar\nAlamat: "+al:"Ambil sendiri")+
 "\nPembayaran: "+$("bayar").value;
 window.open("https://wa.me/"+CFG.wa+"?text="+encodeURIComponent(t),"_blank");
});

(function(){
  var d=new Date(), menit=d.getHours()*60+d.getMinutes(),
      b=menit>=5*60+30 && menit<16*60+40, s=$("status");
  s.textContent=b?"🟢 Buka sekarang · sampai 16.40":"🔴 Tutup · buka 05.30";
})();
hitung();
var burger=$("burger"), menu=$("menu");
burger.addEventListener("click",function(){
  var open=menu.classList.toggle("open");
  burger.classList.toggle("open",open);
  burger.setAttribute("aria-expanded",open);
});
// tutup menu setelah salah satu link diklik
menu.addEventListener("click",function(e){
  if(e.target.tagName==="A"){
    menu.classList.remove("open");
    burger.classList.remove("open");
    burger.setAttribute("aria-expanded","false");
  }
});