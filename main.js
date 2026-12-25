// MIMA QUIZ — versi ringan tanpa WebGL / Three.js
const $ = id => document.getElementById(id);
const data = [
["KEPRIBADIAN","Kalau tiba-tiba ada yang bilang, “Mima dipanggil ke ruang kepala sekolah”, reaksi pertama?","Tenang, mungkin mau dikasih hadiah","Mengingat semua dosa sejak TK","Tanya dulu: ada snack tidak?","Pura-pura jadi patung dekorasi","Tim pemeriksa mencatat: tingkat kewaspadaan Mima cukup menghibur."],
["KEBIASAAN","Kalau baterai HP tinggal 1%, tindakan paling mungkin?","Cari charger dengan kecepatan atlet","Bilang “masih aman” lalu lanjut","Matikan layar dan pasrah","Minta baterai HP sebelah","Baterai 1% saja bisa bikin suasana lebih tegang dari film thriller."],
["PILIHAN SULIT","Pilih satu kemampuan super yang paling berguna.","Bisa menemukan barang yang hilang","Bisa tidur dalam 4 detik","Tahu siapa yang belum membalas chat","Bisa membuat makanan muncul","Kemampuan ini akan diajukan ke kementerian urusan keajaiban."],
["KULINER","Ketika ditanya mau makan apa, jawaban paling mungkin?","Terserah, tapi jangan itu","Apa saja, asal enak","Belum tahu, lihat nanti","Tidak lapar… tapi boleh coba sedikit","Jawaban klasik yang membuat koki perlu membaca pikiran."],
["KEJUJURAN","Kalau bilang “lima menit lagi”, biasanya artinya…","Benar-benar lima menit","Sepuluh menit versi kalender Mima","Masih memilih sesuatu","Waktu adalah konsep fleksibel","Definisi waktu Mima sedang diteliti para ilmuwan."],
["KEPRIBADIAN","Kalau jadi tokoh film, Mima paling cocok jadi…","Tokoh utama yang selalu selamat","Detektif yang curiga pada semua orang","Ratu yang punya aturan sendiri","Karakter misterius pembawa camilan","Sutradara mengangguk. Anggaran film langsung naik."],
["KEBIASAAN","Ada pesan masuk saat Mima sedang sibuk. Apa yang terjadi?","Dibalas begitu ada waktu","Dibaca dulu, dibalas dalam hati","Lupa sampai ada pesan kedua","Dibalas dengan stiker ekspresif","Stiker terkadang punya kemampuan komunikasi tingkat tinggi."],
["PILIHAN SULIT","Pilih teman perjalanan yang paling berguna.","Jago membaca peta","Selalu bawa makanan","Tidak panik saat tersesat","Bisa diajak tertawa","Tim logistik mencatat: makanan tetap masuk pertimbangan utama."],
["KULINER","Makanan datang, tapi ternyata bukan pesanan Mima. Apa langkahnya?","Memastikan dulu pesanannya","Mencoba sedikit, siapa tahu enak","Memanggil pelayan dengan sopan","Menatap makanan penuh tanda tanya","Makanan tersebut kini menjadi saksi dalam kasus MM-020."],
["KEJUJURAN","Kalau ada yang bertanya “lagi ngapain?”, jawaban paling jujur?","Lagi santai","Sibuk, tapi sambil rebahan","Mikir mau ngapain","Menjalankan misi rahasia","Jawaban terakhir membuat petugas keamanan ikut penasaran."],
["KEPRIBADIAN","Pilih gelar kehormatan untuk Mima.","Menteri Urusan Mood","Direktur Utama Camilan","Profesor Menghilang Saat Dicari","Komandan Senyum Misterius","Gelar resmi sedang dicetak dengan tinta emas."],
["KEBIASAAN","Kalau melihat diskon besar, biasanya…","Cek dulu perlu atau tidak","Lihat-lihat sebentar","Kirim ke teman untuk diskusi","Tanya: ini diskon atau ujian?","Bagian keuangan meminta penjelasan atas kata “ujian”."],
["PILIHAN SULIT","Mana yang paling sulit dilakukan?","Memilih menu makanan","Mencari barang yang baru dipegang","Berhenti menonton satu episode lagi","Menolak camilan gratis","Kesimpulan sementara: camilan gratis punya kekuatan besar."],
["KEJUJURAN","Kalau Mima jadi detektif, kasus pertama yang dipecahkan?","Siapa yang menghabiskan camilan","Ke mana kaus kaki sebelah","Siapa yang memindahkan barang","Mengapa charger selalu hilang","Kasus charger hilang telah berlangsung lintas generasi."],
["KEPRIBADIAN","Pilih satu cuaca untuk menemani hari santai.","Hujan dan selimut hangat","Cerah dengan angin sejuk","Mendung untuk tidur siang","Semua cuaca asal tidak ada tugas","Badan meteorologi meminta Mima menjelaskan pilihan keempat."],
["PILIHAN SULIT","Kalau bisa mengulang satu hal hari ini, Mima akan…","Menambah waktu istirahat","Makan sesuatu yang enak","Menyelesaikan satu urusan lebih awal","Mengulang bagian yang paling lucu","Permintaan telah diteruskan ke bagian pengatur waktu."],
["KEBIASAAN","Kalau sedang mencari sesuatu, biasanya…","Cari dengan teliti","Tanya orang sekitar","Cek tempat yang sama berkali-kali","Ternyata barangnya ada di tangan","Petugas menemukan bukti bahwa barang bisa bersembunyi di depan mata."],
["KEPRIBADIAN","Mima lebih memilih jadi…","Tokoh utama yang disayang penonton","Bos yang semua orang segani","Detektif dengan rahasia besar","Orang biasa yang hidupnya penuh kejutan","Pilihan dicatat. Karakter utama tetap tidak bisa digantikan."],
["PILIHAN SULIT","Kalau dapat tiket liburan gratis, yang pertama dipikirkan?","Mau pergi ke mana?","Bawa barang apa saja?","Siapa yang ikut?","Makan apa di sana?","Bagian pariwisata menyetujui prioritas yang sangat penting itu."],
["PERTANYAAN PAMUNGKAS","Setelah 19 pertanyaan ini, apa kesimpulan Mima tentang pemeriksaan ini?","Pemeriksanya agak mencurigakan","Pertanyaannya makin lama makin aneh","Aku curiga ini bukan ujian biasa","Mana surat rahasianya?","Jawaban diterima. Tim pemeriksa menyatakan Mima berhasil melewati sesi absurd ini."]
];

let index=0, selected=null;
const reactions=["Jawaban diterima. Mohon tetap tenang, kamera pengawas sedang ikut bingung.","Hmm… jawaban ini akan dibahas dalam rapat yang sebenarnya tidak pernah dijadwalkan.","Petugas mencatat pilihanmu. Satu printer baru saja mengeluarkan kertas tanpa alasan.","Menarik. Bahkan komputer pemeriksa meminta waktu untuk memahami keputusan ini.","Baiklah, Mima. Jawabanmu resmi masuk ke arsip paling tidak penting namun paling rahasia."];

// Latar atmosferik 2D yang jauh lebih ringan daripada WebGL.
function setupBackground(){
 const canvas=$("world"), ctx=canvas.getContext("2d",{alpha:true});
 if(!ctx) return;
 let w=0,h=0,dpr=1, dust=[];
 function resize(){
  dpr=Math.min(window.devicePixelRatio||1,1.25); w=innerWidth; h=innerHeight;
  canvas.width=Math.floor(w*dpr); canvas.height=Math.floor(h*dpr);
  canvas.style.width=w+"px"; canvas.style.height=h+"px"; ctx.setTransform(dpr,0,0,dpr,0,0);
  dust=Array.from({length:Math.min(34,Math.floor(w/18))},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.8+.4,v:Math.random()*.22+.06,a:Math.random()*.35+.12}));
 }
 resize(); addEventListener("resize",resize,{passive:true});
 let last=0;
 function draw(t){
  requestAnimationFrame(draw); if(t-last<45)return; last=t;
  ctx.clearRect(0,0,w,h);
  const glow=ctx.createRadialGradient(w*.57,h*.38,10,w*.57,h*.38,Math.max(w,h)*.72);
  glow.addColorStop(0,"rgba(113,65,99,.45)");glow.addColorStop(.55,"rgba(53,31,58,.25)");glow.addColorStop(1,"rgba(13,8,18,.08)");ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
  // Garis lengkung dekoratif seperti cincin kristal.
  ctx.save();ctx.translate(w*.76,h*.62);ctx.strokeStyle="rgba(232,198,142,.12)";ctx.lineWidth=1;
  for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(0,0,90+i*48,20+i*12,-.18,0,Math.PI*2);ctx.stroke();}ctx.restore();
  for(const p of dust){p.y-=p.v;if(p.y< -4){p.y=h+4;p.x=Math.random()*w;}ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=`rgba(245,204,224,${p.a})`;ctx.fill();}
 }
 requestAnimationFrame(draw);
}

function showQuestion(){
 const q=data[index];selected=null;
 $("num").textContent=String(index+1).padStart(2,"0");$("caseNo").textContent=`PERTANYAAN ${String(index+1).padStart(2,"0")}`;
 $("category").textContent=`KATEGORI: ${q[0]}`;$("question").textContent=q[1];
 $("progress").style.width=`${((index+1)/20)*100}%`;
 $("count").textContent=`${index} JAWABAN TERSIMPAN`;
 $("reaction").classList.add("hidden");$("nextBtn").classList.add("hidden");
 const box=$("answers");box.innerHTML="";
 q.slice(2,6).forEach((answer,i)=>{const b=document.createElement("button");b.type="button";b.className="answer";b.textContent=String.fromCharCode(65+i)+". "+answer;b.addEventListener("click",()=>choose(i,b));box.appendChild(b)});
}
function choose(i,button){
 if(selected!==null)return;selected=i;
 document.querySelectorAll(".answer").forEach(b=>b.disabled=true);button.classList.add("chosen");
 const q=data[index];$("count").textContent=`${index+1} JAWABAN TERSIMPAN`;
 $("reactionText").textContent=q[6]+" "+reactions[(index+i)%reactions.length];
 $("reaction").classList.remove("hidden");$("nextBtn").classList.remove("hidden");
 $("nextBtn").textContent=index===19?"LIHAT HASIL PEMERIKSAAN  →":"LANJUTKAN  →";
}
function finish(){
 $("quiz").classList.add("hidden");$("result").classList.remove("hidden");
 $("score").textContent="20/20";
 $("resultText").textContent="Mima berhasil menjawab seluruh pertanyaan. Tim pemeriksa menyatakan sesi absurd ini selesai. Namun, ada satu berkas yang belum dibuka…";
 window.scrollTo(0,0);
}
$("startBtn").addEventListener("click",()=>{
 $("landing").classList.add("hidden");$("quiz").classList.remove("hidden");showQuestion();window.scrollTo(0,0);
});
$("nextBtn").addEventListener("click",()=>{if(selected===null)return;index++;if(index<data.length)showQuestion();else finish();});
setupBackground();
$("app").classList.remove("hidden");$("loading").classList.add("hidden");
