import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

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
let scene,camera,renderer,clock,objects=[];
function setup3D(){
 try{
  scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x1b1022,.045);
  camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,.1,100);camera.position.set(0,2.6,8);
  renderer=new THREE.WebGLRenderer({canvas:$("world"),alpha:true,antialias:false,powerPreference:"low-power"});renderer.setPixelRatio(Math.min(devicePixelRatio,1));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=false;
  scene.add(new THREE.AmbientLight(0xffd8e7,1.4));
  const key=new THREE.PointLight(0xf3a8c5,35,18);key.position.set(-3,4,3);scene.add(key);
  const gold=new THREE.PointLight(0xe8c68e,25,16);gold.position.set(4,2,-2);scene.add(gold);
  const floor=new THREE.Mesh(new THREE.CircleGeometry(12,64),new THREE.MeshStandardMaterial({color:0x352039,roughness:.35,metalness:.35}));floor.rotation.x=-Math.PI/2;floor.position.y=-1.3;scene.add(floor);
  const ringMat=new THREE.MeshStandardMaterial({color:0xc88aa9,metalness:.7,roughness:.25});
  for(let i=0;i<3;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(2.1+i*.55,.012,5,48),ringMat);ring.rotation.x=Math.PI/2;ring.position.y=-1.27+i*.008;scene.add(ring);}
  const pillarMat=new THREE.MeshStandardMaterial({color:0x4c2b4c,metalness:.55,roughness:.3});
  for(const x of [-4.6,4.6]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.12,.2,4.5,10),pillarMat);p.position.set(x,.7,-1);scene.add(p);const glow=new THREE.PointLight(0xe6a8c7,8,5);glow.position.set(x,2.4,-.7);scene.add(glow);}
  const crystal=new THREE.Mesh(new THREE.IcosahedronGeometry(.75,0),new THREE.MeshStandardMaterial({color:0xf1b8d1,metalness:.5,roughness:.15,emissive:0x5b244b,emissiveIntensity:.7}));crystal.position.set(0,.1,-2);scene.add(crystal);objects.push(crystal);
  const pedestal=new THREE.Mesh(new THREE.CylinderGeometry(.8,1,.5,32),new THREE.MeshStandardMaterial({color:0x9d6a8c,metalness:.7,roughness:.25}));pedestal.position.set(0,-.65,-2);scene.add(pedestal);
  const dustGeo=new THREE.BufferGeometry(),pos=[];for(let i=0;i<65;i++)pos.push((Math.random()-.5)*15,Math.random()*7-1,(Math.random()-.5)*12-2);
  dustGeo.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));const dust=new THREE.Points(dustGeo,new THREE.PointsMaterial({color:0xf5cce0,size:.025,transparent:true,opacity:.65}));scene.add(dust);objects.push(dust);
  clock=new THREE.Clock();let lastFrame=0;function animate(now=0){requestAnimationFrame(animate);if(now-lastFrame<33)return;lastFrame=now;const t=clock.getElapsedTime();crystal.rotation.y=t*.16;crystal.rotation.x=Math.sin(t*.25)*.08;camera.position.x+=(pointerX*.22-camera.position.x)*.025;camera.position.y+=(2.6+pointerY*.12-camera.position.y)*.025;camera.lookAt(0,.1,-.5);renderer.render(scene,camera)}animate();
  addEventListener("pointermove",e=>{pointerX=(e.clientX/innerWidth-.5)*2;pointerY=(e.clientY/innerHeight-.5)*2});
  addEventListener("resize",()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
 }catch(e){console.warn("3D background unavailable:",e)}
}
function showQuestion(){
 const q=data[index];selected=null;
 $("num").textContent=String(index+1).padStart(2,"0");$("caseNo").textContent=`PERTANYAAN ${String(index+1).padStart(2,"0")}`;
 $("category").textContent=`KATEGORI: ${q[0]}`;$("question").textContent=q[1];
 $("progress").style.width=`${((index+1)/20)*100}%`;
 $("count").textContent=`${index} JAWABAN TERSIMPAN`;
 $("reaction").classList.add("hidden");$("nextBtn").classList.add("hidden");
 const box=$("answers");box.innerHTML="";
 q.slice(2,6).forEach((answer,i)=>{const b=document.createElement("button");b.className="answer";b.textContent=String.fromCharCode(65+i)+". "+answer;b.addEventListener("click",()=>choose(i,b));box.appendChild(b)});
}
function choose(i,button){
 if(selected!==null)return;selected=i;
 document.querySelectorAll(".answer").forEach(b=>b.disabled=true);button.classList.add("chosen");
 $("count").textContent=`${index+1} JAWABAN TERSIMPAN`;
 const q=data[index];$("reactionText").textContent=q[6]+" "+reactions[(index+i)%reactions.length];
 $("reaction").classList.remove("hidden");$("nextBtn").classList.remove("hidden");
 $("nextBtn").textContent=index===19?"LIHAT HASIL PEMERIKSAAN  →":"LANJUTKAN  →";
}
$("nextBtn").addEventListener("click",()=>{if(selected===null)return;index++;if(index<data.length)showQuestion();else finish()});
function finish(){$("quiz").classList.add("hidden");$("result").classList.remove("hidden");$("score").textContent="20/20";$("resultText").textContent="Mima berhasil menjawab seluruh pertanyaan. Tim pemeriksa menyatakan sesi absurd ini selesai. Namun, ada satu berkas yang belum dibuka…";}
$("startBtn").addEventListener("click",()=>{landing.classList.add("hidden");$("quiz").classList.remove("hidden");showQuestion()});
setup3D();$("app").classList.remove("hidden");$("loading").classList.add("hidden");
