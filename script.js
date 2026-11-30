// ====== PENGATURAN (ubah sesuai depo Anda) ======
var CFG={wa:"6281234567890",buka:7,tutup:20,ongkir:5000,gratisOngkir:50000};
var P=[
{id:"isi",n:"Isi Ulang Galon 19L",p:6000,d:"Bawa galon sendiri"},
{id:"baru",n:"Galon + Isi (baru)",p:55000,d:"Galon baru beserta isi"},
{id:"dus",n:"Air Gelas (1 dus)",p:22000,d:"48 gelas × 240 ml"},
{id:"botol",n:"Air Botol 600ml (1 dus)",p:42000,d:"24 botol"}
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
  var ong=(antar&&sub>0&&sub<CFG.gratisOngkir)?CFG.ongkir:0;
  $("sum").innerHTML=lines.length?"<div style='width:100%'>"+lines.map(function(l){return "<div>"+l+"</div>"}).join("")+
   (antar&&sub>0?"<div style='margin-top:6px'>Ongkir: "+(ong?rp(ong):"Gratis")+"</div>":"")+"</div>":"Belum ada produk dipilih.";
  $("total").textContent=rp(sub+ong);
  $("alamatBox").style.display=antar?"block":"none";
  return {sub:sub,ong:ong,lines:lines,antar:antar};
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
  var t="Halo Depo Tirta Bening, saya mau pesan:\n"+h.lines.join("\n")+
   "\n\nTotal: "+rp(h.sub+h.ong)+(h.antar?" (ongkir "+(h.ong?rp(h.ong):"gratis")+")":"")+
   "\nNama: "+nama+"\nHP: "+hp+"\nPengambilan: "+(h.antar?"Diantar\nAlamat: "+al:"Ambil sendiri")+
   "\nPembayaran: "+$("bayar").value;
  window.open("https://wa.me/"+CFG.wa+"?text="+encodeURIComponent(t),"_blank");
});

(function(){
  var j=new Date().getHours(),b=j>=CFG.buka&&j<CFG.tutup,s=$("status");
  s.textContent=b?"🟢 Buka sekarang · sampai "+CFG.tutup+".00":"🔴 Tutup · buka "+CFG.buka+".00";
})();
hitung();