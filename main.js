// MIMA QUIZ — versi ringan tanpa WebGL / Three.js
const $ = id => document.getElementById(id);
const data = [
["KASUS HUSEIN","Kalau Husein tiba-tiba bilang, “Mima, aku punya kabar penting…”, Mima bakal mikir apa?","Mau melamar. AAMIIN paling kencang!","Mau pinjam saldo. Cinta boleh, tagihan jangan.","Mau cerita mimpi ketemu Mima. Bahkan tidurnya bucin.","Paling mau bilang kangen, tapi pembukaannya kayak konferensi pers.","Petugas ikut tegang. Ternyata ini pemeriksaan jantung, bukan pemeriksaan biasa."],
["TEKNOLOGI CINTA","Kalau Husein jadi WiFi, Mima bakal…","Selalu terhubung. Password-nya cuma Mima.","Ganti jaringan. Husein langsung kehilangan sinyal.","Cari posisi paling dekat. Demi koneksi hati.","Matikan router kalau Husein mulai banyak tingkah.","Sinyal cinta terdeteksi. Kecepatan internet tidak dijamin."],
["DARURAT NASIONAL","Kalau Husein ngambek, tindakan Mima yang paling mungkin…","Bujuk sampai senyum lagi. Operasi penyelamatan dimulai.","Kirim makanan. Biar emosinya kenyang dulu.","Ikut ngambek. Akhirnya dua-duanya saling menunggu.","Bilang “iya kamu benar” sambil belum tahu masalahnya.","Tim ahli menyimpulkan: dua orang ngambek bisa mengalahkan satu server."],
["KULINER ROMANTIS","Husein nanya, “Mima mau makan apa?” Jawaban paling berbahaya adalah…","Terserah. Tapi kalau salah pilih, sidang dimulai.","Apa aja. Asal Husein yang traktir. Hehe.","Gak lapar… tapi kalau ada makanan, mari kita musyawarah.","Aku mau kamu. Eh, maksudnya mau ayam geprek!","Koki menangis. Ternyata yang diuji bukan rasa makanan, tapi kemampuan membaca pikiran."],
["UJIAN KESABARAN","Kalau Husein chat “sebentar ya”, menurut Mima sebentar itu…","Lima menit sungguhan. Keajaiban dunia.","Sampai baterai HP tinggal 2%.","Sampai ayam berkokok tiga kali.","Sampai Husein muncul lagi membawa penjelasan 17 paragraf.","Jam dinding mengundurkan diri setelah mendengar definisi sebentar."],
["PILIHAN SUPER","Kalau Mima punya kekuatan super khusus untuk menghadapi Husein, pilih apa?","Bisa mendeteksi Husein lagi kangen dari jarak 1.000 km.","Bisa membungkam Husein saat mulai sok bijak.","Bisa memunculkan makanan setiap Husein bilang lapar.","Bisa teleportasi supaya gak perlu nunggu lama.","Laboratorium menyatakan kekuatan nomor satu berpotensi bikin Husein makin susah fokus."],
["CHAT DARURAT","Husein mengirim pesan: “Mima, jangan marah ya…” Mima langsung…","Malah jadi penasaran. Ada apa ini, Tuan?","Siapkan palu sidang dan saksi.","Balas: “Aku belum marah, tapi sekarang mulai curiga.”","Kirim stiker senyum yang sebenarnya mengandung ancaman.","Petugas keamanan chat diminta siaga. Kalimat pembuka itu memang mencurigakan."],
["LIBURAN IMPIAN","Kalau Husein dan Mima tersesat saat liburan, siapa yang paling mungkin bilang “tenang, aku tahu jalan”?","Husein, walau Google Maps saja ikut bingung.","Mima, sambil membuka peta terbalik.","Kalian berdua. Lalu tersesat dengan penuh keyakinan.","Orang random yang kasihan melihat kalian.","Tim ekspedisi mencatat: cinta boleh buta, tapi peta jangan ikut-ikutan."],
["KASUS MAKANAN","Husein bilang “aku gak lapar”, lalu mengambil kentang goreng Mima. Itu namanya…","Pencurian dengan motif kasih sayang.","Pajak hubungan. Sangat tidak konstitusional.","Tes rasa. Dilakukan demi keselamatan Mima.","Husein sedang menyamar jadi tempat sampah berjalan.","Kentang goreng resmi mengajukan perlindungan hukum."],
["DETIK-DETIK SALTING","Kalau Husein tiba-tiba bilang “aku bersyukur ada Mima”, reaksi Mima…","Senyum sendiri, lalu pura-pura biasa aja.","Balas manis, tapi jantung bikin konser.","Bilang “cieee” padahal ikut salting.","Screenshot dulu buat arsip negara.","Kamera pengawas menangkap senyum mencurigakan. Mima diminta tetap tenang."],
["JABATAN NEGARA","Kalau Mima jadi pejabat khusus di kehidupan Husein, jabatannya adalah…","Menteri Pengatur Rindu dan Kangen.","Direktur Utama Pengendali Husein.","Ketua Komisi Pemeriksa Chat Telat.","Presiden Republik Jangan Lupa Makan.","Surat pengangkatan sedang dicetak. Husein otomatis jadi staf magang."],
["EKONOMI RUMAH TANGGA","Kalau Husein bilang “aku punya kejutan”, Mima berharap…","Buket bunga. Biar klasik tapi manis.","Makanan enak. Ini kebutuhan pokok.","Hadiah lucu yang bikin ketawa.","Bukan tagihan. Tolong jangan tagihan.","Menteri keuangan menyetujui semua, kecuali opsi tagihan."],
["UJIAN PALING BERAT","Mana yang paling susah dilakukan Husein kalau sedang ngobrol sama Mima?","Berhenti cerita karena selalu ada cerita tambahan.","Mengaku kalau dia salah. Perlu rapat kabinet.","Tidak mengecek apakah Mima sudah membalas.","Tidak senyum sendiri setelah baca chat Mima.","Penelitian menemukan bahwa chat Mima berpotensi mengganggu konsentrasi nasional."],
["DETEKTIF CINTA","Kalau Mima jadi detektif, kasus pertama yang harus dipecahkan adalah…","Siapa yang bikin Husein senyum lihat HP.","Kenapa kata “terserah” bisa punya 48 arti.","Ke mana perginya waktu saat ngobrol sama Mima.","Mengapa Husein selalu punya alasan buat bilang kangen.","Kasus dinyatakan rumit. Tersangka utama: rasa sayang yang kebanyakan."],
["RAMALAN CUACA","Ramalan cuaca hubungan hari ini: Husein sedang…","Hujan rindu disertai angin kangen.","Cerah, karena Mima membalas chat.","Mendung tipis akibat chat cuma dibaca.","Badai salting dengan peluang senyum 100%.","BMKG meminta Husein berhenti menyebarkan awan rindu ke seluruh wilayah."],
["MESIN WAKTU","Kalau dapat satu tombol ajaib untuk mengulang momen bersama Husein, Mima pilih…","Momen paling lucu sampai ketawa gak berhenti.","Obrolan sederhana yang ternyata bikin nyaman.","Saat saling menyemangati.","Momen ketika Husein bikin Mima merasa dihargai.","Mesin waktu menolak bekerja karena terlalu banyak kenangan yang ingin diputar."],
["BARANG HILANG","Husein kehilangan sesuatu. Mima menemukan barang itu ternyata ada di tangannya sendiri. Mima akan…","Bilang: barangnya sedang menyamar.","Pura-pura jadi detektif profesional.","Menyalahkan gravitasi.","Tetap mencari, siapa tahu ada barang lain ikut hilang.","Petugas menemukan bahwa musuh terbesar manusia adalah lupa naruh barang sendiri."],
["JANJI MASA DEPAN","Kalau Husein dan Mima bikin janji sederhana untuk masa depan, yang paling penting adalah…","Tetap saling menghargai meski lagi beda pendapat.","Jangan lupa saling mendoakan.","Bisa ketawa bareng bahkan saat hari lagi berat.","Husein wajib belajar cuci piring. Ini pasal penting.","Notaris tersenyum. Pasal cuci piring akan dimasukkan ke dokumen resmi."],
["HADIAH MISTERIUS","Kalau Husein memberi Mima hadiah tanpa bilang apa-apa, Mima bakal…","Buka pelan-pelan, takut isinya bom glitter.","Tebak dulu sampai 27 kemungkinan.","Langsung bilang terima kasih sambil penasaran.","Cari kartu kecil yang mungkin diselipkan Husein.","Tim pemeriksa menemukan bahwa hadiah terbaik kadang bukan barangnya, tapi niat di baliknya."],
["PERTANYAAN PAMUNGKAS","Setelah 19 pertanyaan absurd ini, apa kesimpulan Mima tentang Husein?","Orangnya agak aneh, tapi bikin hari jadi lebih ramai.","Banyak tingkah, tapi perhatian juga.","Kadang bikin geleng-geleng, kadang bikin senyum sendiri.","Aku curiga ada surat rahasia dari dia. MANA SURATNYA?!","Pemeriksaan selesai! Mima dinyatakan lolos dengan predikat: korban humor dan perhatian Husein. Berkas rahasia segera dibuka."]
];

let index=0, selected=null, participantName="", chosenAnswers=[];
const reactions=["Waduh, jawaban Mima bikin petugas ikut salting. Lanjutkan, jangan bubar dulu.","Pilihan dicatat. Husein di ruang sebelah pura-pura tidak kepo.","Sistem mendeteksi kadar lucu meningkat. Mohon jauhkan HP dari air mata ketawa.","Jawaban masuk arsip. Satu petugas barusan bilang, “kok gemes sih?”","Komputer pemeriksa hang sebentar. Bukan error, cuma ikut baper."];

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
 $("count").textContent=`${chosenAnswers.length} JAWABAN TERSIMPAN`;
 $("reaction").classList.add("hidden");$("nextBtn").classList.add("hidden");$("changeAnswerBtn").classList.add("hidden");
 const box=$("answers");box.innerHTML="";
 q.slice(2,6).forEach((answer,i)=>{const b=document.createElement("button");b.type="button";b.className="answer";b.textContent=String.fromCharCode(65+i)+". "+answer;b.addEventListener("click",()=>choose(i,b));box.appendChild(b)});
}
function choose(i,button){
 // Pilihan tetap bisa disentuh lagi; pilihan terbaru menggantikan pilihan sebelumnya.
 selected=i;
 document.querySelectorAll(".answer").forEach((b,j)=>{b.classList.toggle("chosen",j===i);b.setAttribute("aria-pressed",j===i?"true":"false")});
 const q=data[index];
 $("reactionText").textContent=q[6]+" "+reactions[(index+i)%reactions.length];
 $("reaction").classList.remove("hidden");$("nextBtn").classList.remove("hidden");$("changeAnswerBtn").classList.remove("hidden");
 $("nextBtn").textContent=index===19?"SELESAI & LIHAT HASIL  →":"KONFIRMASI & LANJUTKAN  →";
 $("count").textContent=`${chosenAnswers.length} JAWABAN TERSIMPAN • PILIHAN BISA DIUBAH`;
}
function changeAnswer(){
 selected=null;
 document.querySelectorAll(".answer").forEach(b=>{b.classList.remove("chosen");b.setAttribute("aria-pressed","false")});
 $("reaction").classList.add("hidden");$("nextBtn").classList.add("hidden");$("changeAnswerBtn").classList.add("hidden");
 $("count").textContent=`${chosenAnswers.length} JAWABAN TERSIMPAN • SILAKAN PILIH LAGI`;
}
function makeShareText(){
 let lines=[`HASIL MIMA QUIZ`, `Nama peserta: ${participantName}`, `Tanggal: ${new Date().toLocaleDateString("id-ID")}`, "", "REKAP 20 JAWABAN:"];
 chosenAnswers.forEach((a,i)=>{const q=data[i];lines.push(`${i+1}. ${q[1]}`,`   Jawaban: ${String.fromCharCode(65+a.index)}. ${q[a.index+2]}`)});
 lines.push("", "Dikirim dari MIMA QUIZ ✉");return lines.join("\n");
}
async function copyResults(){
 const text=makeShareText();
 try{
  if(navigator.clipboard && window.isSecureContext){await navigator.clipboard.writeText(text);}
  else{const area=document.createElement("textarea");area.value=text;area.style.position="fixed";area.style.opacity="0";document.body.appendChild(area);area.select();const ok=document.execCommand("copy");area.remove();if(!ok)throw new Error("copy failed");}
  $("shareStatus").textContent="Rekap berhasil disalin. Buka WhatsApp Husein, lalu tempel dan kirim.";
 }catch(err){$("shareStatus").textContent="Belum bisa menyalin otomatis. Coba tombol bagikan.";}
}
async function shareResults(){
 const text=makeShareText();
 try{
  if(navigator.share){await navigator.share({title:"Hasil MIMA QUIZ",text});$("shareStatus").textContent="Menu berbagi dibuka. Pilih WhatsApp lalu kirim ke Husein ya!";}
  else{await copyResults();}
 }catch(err){if(err && err.name!=="AbortError") $("shareStatus").textContent="Berbagi gagal. Coba gunakan tombol Salin Rekap Jawaban.";}
}
function finish(){
 $("quiz").classList.add("hidden");$("result").classList.remove("hidden");
 $("score").textContent=`${chosenAnswers.length}/20`;
 $("resultText").textContent=`${participantName} berhasil menyelesaikan seluruh pertanyaan. Sekarang hasilnya bisa dikirim ke Husein sebelum membuka berkas rahasia.`;
 $("participantGreeting").textContent=`Peserta: ${participantName} • Berikut semua jawaban yang dipilih.`;
 const summary=$("answerSummary");summary.innerHTML="";
 chosenAnswers.forEach((a,i)=>{const q=data[i];const row=document.createElement("div");row.className="summary-row";const title=document.createElement("b");title.textContent=`${i+1}. ${q[0]}`;const answer=document.createElement("span");answer.textContent=`${String.fromCharCode(65+a.index)}. ${q[a.index+2]}`;row.append(title,answer);summary.appendChild(row)});
 window.scrollTo(0,0);
}
$("startBtn").addEventListener("click",()=>{
 const name=$("participantName").value.trim();
 if(!name){$("nameError").classList.remove("hidden");$("participantName").focus();return;}
 participantName=name;chosenAnswers=[];index=0;$("nameError").classList.add("hidden");
 $("landing").classList.add("hidden");$("quiz").classList.remove("hidden");showQuestion();window.scrollTo(0,0);
});
$("participantName").addEventListener("input",()=>$("nameError").classList.add("hidden"));
$("nextBtn").addEventListener("click",()=>{if(selected===null)return;chosenAnswers[index]={index:selected};index++;if(index<data.length)showQuestion();else finish();});
$("changeAnswerBtn").addEventListener("click",changeAnswer);
$("shareResultsBtn").addEventListener("click",shareResults);
$("copyResultsBtn").addEventListener("click",copyResults);

$("openLetterBtn").addEventListener("click",()=>{
 $("result").classList.add("hidden");$("letter").classList.remove("hidden");window.scrollTo(0,0);
});
// Kembali dari surat ke hasil tanpa menghapus jawaban yang sudah tersimpan.
function returnToQuizResults(){
 const letter=$("letter"), result=$("result");
 if(letter) letter.classList.add("hidden");
 if(result) result.classList.remove("hidden");
 window.scrollTo({top:0,behavior:"instant"});
}
// Expose handler untuk tombol HTML sekaligus pasang listener sebagai cadangan.
window.returnToQuizResults = returnToQuizResults;
const backButton=$("backToResultsBtn");
if(backButton){
 backButton.onclick=returnToQuizResults;
 backButton.addEventListener("click",returnToQuizResults);
}
$("replayBtn").addEventListener("click",()=>{
 index=0;selected=null;chosenAnswers=[];$("participantName").value=participantName;$("letter").classList.add("hidden");$("result").classList.add("hidden");$("landing").classList.remove("hidden");window.scrollTo(0,0);
});
setupBackground();
$("app").classList.remove("hidden");$("loading").classList.add("hidden");
