/* Simulasi TKA Bahasa Indonesia – Paket 6
   Adaptasi pola soal "Prediksi TKA Bahasa Indonesia – SD Islam Al Azhar 20 Cibubur, Naskah 2".
   Nomor 1–30 mengikuti tipe soal PDF (Sesuai/Tidak Sesuai, Mendukung/Tidak Mendukung, bagan, pilih dua); teks ditulis ulang. */
const PAKET={
id:'bi-6',mapel:'Bahasa Indonesia',judul:'Simulasi Bahasa Indonesia Paket 6',ket:'Adaptasi Prediksi TKA SD Islam Al Azhar 20 Cibubur (Naskah 2) · teks ditulis ulang',
waktu:75,acak:true,warna:['#087f5b','#20c997','#e6fcf5'],
bagian:['Teks Cerita & Informasi (1–15)','Teks Informasi, Sastra & Penalaran (16–30)'],
teks:{
bazar:`<h4>Bazar Kreasi Barang Bekas di SD Cahaya Ilmu</h4>
<p>Untuk memperingati Hari Bumi, SD Cahaya Ilmu mengadakan bazar kreasi barang bekas. Setiap kelas 4, 5, dan 6 wajib mengisi satu meja pamer. Pak Rudi, guru Seni Rupa, mengingatkan, "Semua karya harus dibuat sendiri dari barang bekas. Jangan membeli hiasan jadi."</p>
<p>Kelas 6A memutuskan membuat "Lampu Hias dari Kaleng" dan "Tempat Pensil dari Kardus Susu". Waktunya hanya seminggu, sehingga banyak siswa cemas. Nadia, ketua kelas, lalu mengusulkan, "Kita bagi tugas sesuai kemampuan masing-masing. Ada yang mengumpulkan bahan, ada yang menggambar pola, dan ada yang menjelaskan karya kepada pengunjung."</p>
<p>Setiap pulang sekolah, siswa 6A berkumpul di ruang kelas. Ada yang melubangi kaleng, ada yang mengecat, dan ada yang berlatih presentasi. Walau lelah, mereka tetap ceria karena bekerja bersama.</p>
<p>Pada hari bazar, meja kelas 6A paling ramai dikunjungi. Kepala sekolah berkata, "Kalian hebat. Barang yang dibuang orang, di tangan kalian menjadi permata."</p>`,
ronda:`<h4>Gotong Royong Membersihkan Selokan di RW 05</h4>
<p>Gotong royong adalah kegiatan bekerja bersama untuk kepentingan umum. Warga RW 05 Desa Sukasari membersihkan selokan bersama setiap Minggu pertama setiap bulan.</p>
<p>Pertama, gotong royong membuat lingkungan sehat. Warga mengeluarkan lumpur dan sampah dari selokan sehingga air mengalir lancar dan tidak menjadi sarang nyamuk.</p>
<p>Kedua, gotong royong mempererat persaudaraan. Warga yang sibuk bekerja pada hari biasa dapat bertemu, bercakap-cakap, dan makan bersama setelah kerja bakti.</p>
<p>Ketiga, pekerjaan berat menjadi ringan. Selokan sepanjang satu kilometer dapat dibersihkan dalam dua jam karena dikerjakan puluhan orang.</p>
<p>Anak-anak juga dilibatkan dalam tugas ringan, seperti memungut sampah plastik dan membagikan air minum.</p>`,
toga:`<h4>Taman Obat Keluarga (Toga) Sekolah</h4>
<p>Setiap Kamis, siswa SD Negeri 2 Melati merawat taman obat keluarga di belakang sekolah. Tanaman seperti jahe, kunyit, dan sereh dipanen lalu dibagikan kepada warga sekolah.</p>
<p>Bulan lalu, banyak tanaman mulai layu karena hujan tidak turun selama tiga minggu dan pompa air sekolah rusak. Bu Sumi, penjaga kantin, terpaksa mengangkut air dengan jeriken dari rumahnya.</p>
<p>Melihat itu, Galang dan Nisa berpikir. "Bagaimana kalau kita pakai air bekas cucian sayur dan buah dari kantin?" usul Nisa. Mereka menyiapkan ember di dapur kantin untuk menampung air itu, lalu membawanya ke taman setiap istirahat. Teman-teman sekelas pun ikut membantu, dan tanaman kembali segar.</p>
<p>Kepala sekolah tersenyum, "Kalian tahu peribahasa <i>tak ada rotan, akar pun jadi</i>? Kalian sudah membuktikannya."</p>`,
tidur:`<h4>Pentingnya Tidur Cukup</h4>
<p>Tidur adalah waktu bagi tubuh untuk beristirahat. Anak usia sekolah memerlukan tidur sekitar 9–11 jam setiap malam.</p>
<p>Pertama, tidur cukup memulihkan tenaga. Anak yang tidurnya cukup bangun dengan tubuh segar dan tidak mudah sakit.</p>
<p>Kedua, tidur cukup membantu otak menyimpan pelajaran. Apa yang dipelajari pada siang hari menjadi lebih mudah diingat.</p>
<p>Ketiga, tidur cukup menjaga suasana hati. Anak yang cukup tidur tidak mudah marah dan lebih senang bermain bersama teman.</p>
<p>Jika kurang tidur, anak akan mengantuk di kelas, sulit memusatkan perhatian, dan mudah lupa pelajaran. Karena itu, biasakan tidur lebih awal dan jauhkan gawai sebelum tidur.</p>`,
surat:`<p class="ni" style="text-align:right">Depok, 3 Oktober</p>
<p class="ni">Untuk Kakek tersayang di Semarang,</p>
<p>Assalamu'alaikum, Kek. Semoga Kakek sehat selalu.</p>
<p>Minggu lalu sekolahku mengadakan "Lomba Roket Air". Setiap kelompok membuat roket dari botol plastik. Roket kelompokku dua kali jatuh miring dan hanya terbang dekat. Aku sempat kesal dan ingin berhenti. Lalu aku teringat pesan Kakek: "Kalau belum berhasil, cari tahu sebabnya, lalu perbaiki." Aku bertanya kepada Pak Hendra, guru IPA, dan ternyata sirip roketnya tidak sama panjang. Kami pun memperbaikinya dengan teliti.</p>
<p>Akhirnya kelompok kami meraih Juara 3. Kata Pak Hendra, kami menang karena tidak mudah menyerah. Sekarang aku dan adikku sering membuat percobaan sains sederhana di rumah.</p>
<p>Kapan Kakek main ke Depok? Kami semua rindu.</p>
<p class="ni">Salam sayang,<br>Raihan</p>`,
lampion:`<h4>Cara Membuat Lampion dari Gelas Plastik Bekas</h4>
<p>Gelas plastik bekas minuman jangan langsung dibuang. Gelas itu bisa dibuat menjadi lampion hias yang cantik.</p>
<p class="ni">Alat dan bahan: 8 gelas plastik bekas, gunting, staples, lampu LED kecil bertenaga baterai, dan kertas warna.</p>
<p class="ni">Langkah pembuatan:<br>1. Cuci gelas hingga bersih, lalu keringkan.<br>2. Gunting kertas warna berbentuk bintang dan tempelkan pada gelas.<br>3. Susun gelas melingkar dengan mulut gelas menghadap ke luar, lalu satukan dengan staples. Minta bantuan orang dewasa agar jari tidak tertusuk staples.<br>4. Buat lingkaran kedua dengan cara yang sama, lalu satukan kedua lingkaran sehingga membentuk bola.<br>5. Masukkan lampu LED ke tengah bola gelas.<br>6. Gantung lampion di kamar atau teras.</p>
<p>Dengan membuat lampion ini, kita berkreasi sekaligus mengurangi sampah plastik.</p>`,
burung:`<h4>Paruh Burung dan Makanannya</h4>
<p>Bentuk paruh burung berbeda-beda sesuai dengan jenis makanannya. Burung pemakan biji, seperti burung pipit dan perkutut, memiliki paruh pendek dan tebal untuk memecah biji. Burung pemakan daging, seperti elang dan burung hantu, memiliki paruh tajam dan bengkok untuk mencabik mangsa. Burung pengisap madu, seperti burung kolibri, memiliki paruh panjang dan runcing untuk mengisap nektar bunga.</p>
<table><tr><th>Jenis makanan</th><th>Contoh burung</th><th>Bentuk paruh</th></tr><tr><td>Biji-bijian</td><td>Pipit, perkutut</td><td>Pendek dan tebal</td></tr><tr><td>Daging</td><td>Elang, burung hantu</td><td>Tajam dan bengkok</td></tr><tr><td>Nektar (madu bunga)</td><td>Kolibri</td><td>Panjang dan runcing</td></tr></table>`,
diorama:`<h4>Kerja Kelompok Membuat Diorama</h4>
<p>Hari Senin, kelompok 2 kelas 6 SD Bina Insani mendapat tugas membuat diorama ekosistem sawah. Anggotanya Laras, Yusuf, dan Kevin. Mereka sepakat mengerjakannya di rumah Laras pukul tiga sore.</p>
<p>Laras sudah menyiapkan kardus dan cat. Yusuf datang membawa tanah liat. Namun, sampai pukul setengah empat, Kevin belum datang.</p>
<p>"Kevin pasti lupa. Dia memang suka seenaknya," keluh Yusuf. Laras menjawab dengan tenang, "Jangan menuduh dulu, Suf. Siapa tahu ada halangan. Kita mulai saja bagian kita, nanti Kevin bisa menyusul."</p>
<p>Tak lama, Kevin datang dengan baju basah. "Maaf, tadi ban sepedaku bocor, jadi aku menuntunnya sambil kehujanan," katanya. Laras dan Yusuf meminjamkan handuk, lalu mereka bertiga membuat sawah dari tanah liat bersama. Diorama selesai tepat waktu dan mendapat nilai terbaik.</p>`,
celengan:`<h4>Celengan Bambu Aisyah</h4>
<p>Sejak kelas 3, Aisyah menabung di celengan bambu buatan kakeknya. Setiap hari ia menyisihkan Rp2.000 dari uang sakunya.</p>
<p>"Kek, kenapa kita harus menabung?" tanya Aisyah suatu hari.</p>
<p>"Menabung mengajarkan kita berhemat. Selain itu, tabungan bisa dipakai menolong orang lain saat mereka membutuhkan," jawab Kakek.</p>
<p>Saat kelas 6, Aisyah membelah celengannya. Uangnya terkumpul Rp250.000. Ia membeli tas dan sepatu sekolah untuk Fatimah, adik kelasnya yang rumahnya terkena musibah kebakaran.</p>
<p>"Terima kasih, Kak Aisyah," ucap Fatimah dengan mata berbinar. Aisyah merasa sangat bahagia. Ternyata menabung tidak hanya bermanfaat untuk diri sendiri, tetapi juga dapat membahagiakan orang lain.</p>`,
pojok:`<h4>Pojok Baca Masjid Al-Ikhlas</h4>
<p>Setiap Ahad pagi setelah pengajian, remaja masjid membuka Pojok Baca di serambi Masjid Al-Ikhlas. Rak kayu sederhana di sana berisi buku cerita nabi, ensiklopedia anak, dan majalah sains.</p>
<p>Hafiz dan teman-temannya selalu datang lebih awal. Kak Zahra, pengurus pojok baca, sering berkata, "Buku adalah teman yang tidak pernah bosan mengajarimu."</p>
<p>Hafiz meminjam buku tentang gunung berapi. Di rumah, ia menunjukkan gambar-gambarnya kepada adiknya. Adiknya penasaran dan minta diajak ke pojok baca minggu depan.</p>
<p>Menurut pengurus masjid, sejak ada pojok baca, anak-anak di sekitar masjid lebih sering membaca daripada bermain gawai.</p>`,
upacara:`<h4>Upacara Bendera Hari Senin</h4>
<p>Senin pagi, siswa SD Al-Hikmah sudah berbaris rapi di lapangan sebelum pukul 07.00. Upacara dimulai tepat waktu.</p>
<p>Pemimpin upacara memberi aba-aba dengan suara lantang, dan semua peserta mengikutinya dengan tertib. Dalam amanatnya, Pak Kepala Sekolah berkata, "Upacara bukan sekadar berdiri di lapangan. Di sini kalian belajar disiplin, menghormati jasa pahlawan, dan mencintai tanah air."</p>
<p>Walaupun matahari mulai terik, semua siswa tetap berdiri tegap hingga upacara selesai. Setelah itu mereka masuk kelas dengan tertib.</p>`,
puisi:`<h4>Ayah, Pohon Rindang di Halaman</h4><p class="src" style="text-align:center">(karya: Tim Latihan TKA)</p>
<p class="puisi">Ayah, engkau pohon rindang di halaman
tempatku berteduh dari panas dan hujan
nasihatmu mengalir bagai air pancuran
menyegarkan hatiku yang kebingungan

Pagi-pagi engkau sudah berangkat
pulang petang dengan wajah penat
namun senyummu tak pernah lewat
menyambutku dengan pelukan erat

Ayah, maafkan bila aku membantah
lupa berterima kasih atas lelah
kelak bila aku dewasa dan berilmu
kubalas jasamu dengan baktiku</p>`,
gamelan:`<h4>Gamelan, Musik Tradisional Jawa dan Bali</h4>
<p class="ni"><b>1. Pengertian</b><br>Gamelan adalah seperangkat alat musik tradisional yang sebagian besar terbuat dari logam, seperti gong, saron, dan bonang. Gamelan dimainkan dengan cara dipukul. UNESCO menetapkan gamelan sebagai Warisan Budaya Takbenda dunia pada 15 Desember 2021.</p>
<p class="ni"><b>2. Alat Musik Daerah Lain</b><br>Indonesia juga memiliki alat musik tradisional lain, misalnya Tifa dari Papua dan Gendang Beleq dari Lombok.</p>
<p class="ni"><b>3. Cara Memainkan</b><br>Gamelan dimainkan oleh banyak orang sekaligus. Setiap pemain memegang alat yang berbeda dan harus mengikuti irama bersama. Bermain gamelan melatih kesabaran dan kekompakan.</p>
<p class="ni"><b>4. Pelestarian</b><br>Kini banyak sekolah dan sanggar mengajarkan gamelan. Ada pula kelompok yang memainkan lagu anak-anak dengan gamelan agar disukai generasi muda.</p>
<p class="ni" style="text-align:center;font-size:13px">🖼️ <i>Gambar: Berbagai alat musik tradisional dari berbagai daerah di Indonesia</i></p>`
},
soal:[
/* 1–3 */
{b:0,teks:'bazar',t:'pg',sub:'Informasi Tersurat (Tokoh)',q:`<p>Siapa yang pertama kali mengusulkan pembagian tugas agar persiapan bazar berjalan lancar?</p>`,o:['Seluruh siswa kelas 6A','Pak Rudi','Kepala sekolah','Nadia'],ans:3,
bh:`Paragraf 2: "Nadia, ketua kelas, lalu mengusulkan, 'Kita bagi tugas …'"`},
{b:0,teks:'bazar',t:'pg',sub:'Makna Ungkapan',q:`<p>"Barang yang dibuang orang, di tangan kalian menjadi permata." Makna ungkapan kepala sekolah tersebut adalah …</p>`,o:['Barang bekas yang dianggap tidak berguna dapat diolah menjadi karya yang bernilai.','Siswa kelas 6A menemukan permata di tempat sampah.','Kepala sekolah akan menjual karya siswa dengan harga mahal.','Karya kelas 6A dihiasi permata asli.'],ans:0,
bh:`"Permata" di sini adalah kiasan untuk sesuatu yang berharga. Barang buangan diolah menjadi karya bernilai.`},
{b:0,teks:'bazar',t:'bs',label:['Sesuai','Tidak Sesuai'],sub:'Meneladani Perilaku Tokoh',q:`<p>Perilaku berikut yang sesuai untuk diteladani dari cerita Nadia dan teman-temannya adalah … Pilih Sesuai atau Tidak Sesuai!</p>`,
o:['Bayu membawa kaleng bekas dari rumah untuk bahan karya kelas.','Sinta memilih diam di rumah karena takut karyanya jelek.','Siswa membeli hiasan jadi di toko agar karyanya cepat selesai.'],ans:[true,false,false],
bh:`Membawa bahan bekas = ikut bekerja sama ✅<br>Tidak ikut membantu bertentangan dengan sikap kelas 6A ❌<br>Membeli hiasan jadi dilarang Pak Rudi ❌`},
/* 4–5 */
{b:0,teks:'ronda',t:'pgk',sub:'Informasi Tersurat (Manfaat)',q:`<p>Berdasarkan teks, apa saja manfaat gotong royong bagi warga? <b>Pilih dua jawaban yang benar!</b></p>`,o:['Mempererat persaudaraan antarwarga','Membuat warga malas bekerja','Membuat pekerjaan berat terasa ringan','Menambah lumpur di selokan'],ans:[0,2],
bh:`Manfaat kedua (persaudaraan) dan ketiga (pekerjaan berat jadi ringan) disebut di teks ✅✅. Dua pilihan lainnya bertentangan dengan teks.`},
{b:0,teks:'ronda',t:'pg',sub:'Bagan Sebab-Akibat',q:`<p>Bagan yang sesuai untuk menggambarkan tujuan warga membersihkan selokan berdasarkan teks adalah …</p>`,o:['Selokan meluap → Sampah menumpuk → Warga membersihkan','Warga membersihkan selokan → Muncul banyak nyamuk → Air mengalir lancar','Warga mengeluarkan lumpur dan sampah → Air mengalir lancar → Tidak menjadi sarang nyamuk','Hujan deras → Selokan bersih → Warga mengeluarkan lumpur → Lingkungan sehat'],ans:2,
bh:`Paragraf 2: warga mengeluarkan lumpur dan sampah → air mengalir lancar → tidak menjadi sarang nyamuk. Urutan sebab-akibatnya harus sesuai teks.`},
/* 6–8 */
{b:0,teks:'toga',t:'pg',sub:'Sebab dalam Cerita',q:`<p>Mengapa tanaman di taman obat keluarga sempat layu?</p>`,o:['Siswa tidak mau merawat tanaman lagi.','Hujan tidak turun selama tiga minggu dan pompa air sekolah rusak.','Bibit tanaman sudah habis.','Bu Sumi melarang siswa masuk taman.'],ans:1,
bh:`Paragraf 2: "banyak tanaman mulai layu karena hujan tidak turun selama tiga minggu dan pompa air sekolah rusak."`},
{b:0,teks:'toga',t:'pg',sub:'Makna Peribahasa',q:`<p>"Tak ada rotan, akar pun jadi." Arti peribahasa tersebut dalam cerita adalah …</p>`,o:['Siswa harus mencari rotan untuk memagari taman.','Tanaman obat hanya tumbuh jika akarnya kuat.','Kepala sekolah akan membeli rotan.','Jika sarana yang diharapkan tidak ada, benda lain dapat dimanfaatkan untuk mengatasi masalah.'],ans:3,
bh:`Galang dan Nisa tidak punya air dari pompa, jadi mereka memakai air bekas cucian sayur. Itulah makna "tak ada rotan, akar pun jadi".`},
{b:0,teks:'toga',t:'bs',label:['Sesuai','Tidak Sesuai'],sub:'Meneladani Perilaku',q:`<p>Tindakan berikut yang sesuai untuk diteladani dari cerita Galang dan Nisa adalah … Tentukan Sesuai atau Tidak Sesuai!</p>`,
o:['Dimas menyiram tanaman dengan air bekas wudu yang ditampung.','Rara membiarkan keran air mengalir saat bermain.','Kelas 6C menempel poster ajakan menghemat air di dekat taman.'],ans:[true,false,true],
bh:`Memanfaatkan air bekas dan mengajak menghemat air sesuai dengan sikap Galang dan Nisa ✅✅<br>Membuang-buang air bertentangan ❌`},
/* 9–10 */
{b:0,teks:'tidur',t:'pgk',sub:'Informasi Tersurat',q:`<p>Berdasarkan informasi tersebut, apa saja manfaat tidur cukup bagi anak sekolah? <b>Pilih dua jawaban yang benar!</b></p>`,o:['Membuat anak mudah marah','Memulihkan tenaga sehingga tubuh segar','Membantu otak menyimpan pelajaran','Membuat anak sulit berkonsentrasi'],ans:[1,2],
bh:`Manfaat pertama (memulihkan tenaga) dan kedua (membantu otak menyimpan pelajaran) ✅✅.`},
{b:0,teks:'tidur',t:'pg',sub:'Bagan Akibat',q:`<p>Bagan yang sesuai untuk menggambarkan akibat jika anak kurang tidur berdasarkan teks adalah …</p>`,o:['Kurang tidur → Tubuh segar → Mudah konsentrasi → Nilai bagus','Kurang tidur → Mengantuk di kelas → Sulit memusatkan perhatian → Mudah lupa pelajaran','Tidur cukup → Tenaga pulih → Senang bermain → Banyak teman','Kurang tidur → Tidak mudah marah → Senang bermain → Berprestasi'],ans:1,
bh:`Paragraf terakhir: kurang tidur → mengantuk di kelas → sulit memusatkan perhatian → mudah lupa pelajaran.`},
/* 11–12 */
{b:0,teks:'surat',t:'pg',sub:'Kesesuaian Isi Surat',q:`<p>Pernyataan yang sesuai dengan isi surat Raihan adalah …</p>`,o:['Raihan menulis surat karena meraih juara 1.','Roket kelompok Raihan awalnya jatuh miring.','Kakek tinggal di Depok bersama Raihan.','Pak Hendra adalah kakek Raihan.'],ans:1,
bh:`"Roket kelompokku dua kali jatuh miring." Raihan meraih Juara 3, Kakek tinggal di Semarang, dan Pak Hendra adalah guru IPA.`},
{b:0,teks:'surat',t:'bs',sub:'Pelajaran dari Pengalaman',q:`<p>Pelajaran yang dapat diambil dari pengalaman Raihan adalah … Tentukan Benar atau Salah!</p>`,
o:['Ketika belum berhasil, sebaiknya langsung berhenti.','Nasihat kakek dan bantuan guru membantu Raihan menyelesaikan masalah.','Mencari penyebab kegagalan lalu memperbaikinya dapat membawa keberhasilan.'],ans:[false,true,true],
bh:`Raihan sempat ingin berhenti, tetapi tidak jadi. Jadi pernyataan 1 ❌. Pernyataan 2 dan 3 sesuai isi surat ✅✅`},
/* 13–15 */
{b:0,teks:'lampion',t:'pg',sub:'Informasi Tersurat Prosedur',q:`<p>Berdasarkan teks, alat yang digunakan untuk menyatukan gelas-gelas plastik adalah …</p>`,o:['gunting','kertas warna','staples','lampu LED'],ans:2,
bh:`Langkah 3: "… lalu satukan dengan staples."`},
{b:0,teks:'lampion',t:'pgk',sub:'Alasan dalam Prosedur',q:`<p>Mengapa kita perlu meminta bantuan orang dewasa saat menyatukan gelas dengan staples? <b>Pilih dua jawaban yang benar!</b></p>`,o:['Karena gelas harus dicuci dulu','Karena isi staples tajam dan bisa menusuk jari','Supaya lampu LED menyala lebih terang','Agar terhindar dari luka pada tangan'],ans:[1,3],
bh:`Langkah 3 menyebut bantuan orang dewasa "agar jari tidak tertusuk staples" → staples tajam dan bisa melukai ✅✅.`},
{b:0,teks:'lampion',t:'pg',sub:'Tujuan Teks',q:`<p>Tujuan utama teks "Cara Membuat Lampion dari Gelas Plastik Bekas" adalah …</p>`,o:['memberi petunjuk cara memanfaatkan gelas plastik bekas menjadi lampion','mengajak pembaca membeli lampion di toko','menjelaskan bahaya gelas plastik','menceritakan pengalaman penulis menghias kamar'],ans:0,
bh:`Teks prosedur bertujuan memberi petunjuk atau langkah-langkah membuat sesuatu.`},
/* 16–18 */
{b:1,teks:'burung',t:'pg',sub:'Membaca Tabel',q:`<p>Berdasarkan teks, contoh burung yang memiliki paruh tajam dan bengkok adalah …</p>`,o:['pipit dan perkutut','kolibri','elang dan burung hantu','pipit dan kolibri'],ans:2,
bh:`Tabel: pemakan daging (elang, burung hantu) → paruh tajam dan bengkok.`},
{b:1,teks:'burung',t:'pg',sub:'Gagasan Utama',q:`<p>Perbedaan bentuk paruh burung pada teks terutama disebabkan oleh …</p>`,o:['tempat tinggalnya','warna bulunya','jenis makanannya','ukuran sayapnya'],ans:2,
bh:`Kalimat pertama: "Bentuk paruh burung berbeda-beda sesuai dengan jenis makanannya."`},
{b:1,teks:'burung',t:'bs',sub:'Kesesuaian Informasi',q:`<p>Tentukan Benar atau Salah berdasarkan isi teks!</p>`,
o:['Burung pipit berparuh pendek dan tebal karena memakan biji.','Paruh burung kolibri panjang dan runcing untuk mengisap nektar.','Burung elang memakan biji-bijian.'],ans:[true,true,false],
bh:`Pernyataan 1 dan 2 sesuai tabel ✅✅. Elang adalah pemakan daging ❌`},
/* 19–20 */
{b:1,teks:'diorama',t:'pg',sub:'Alasan Tindakan Tokoh',q:`<p>Mengapa Laras tidak ikut menyalahkan Kevin yang terlambat?</p>`,o:['Karena Laras memahami Kevin mungkin ada halangan dan tetap mengutamakan tugas bersama','Karena Laras takut kepada Yusuf','Karena Laras sudah menyelesaikan diorama sendirian','Karena Kevin berjanji membelikan Laras makanan'],ans:0,
bh:`Laras berkata, "Jangan menuduh dulu … Siapa tahu ada halangan. Kita mulai saja bagian kita."`},
{b:1,teks:'diorama',t:'pgk',sub:'Nilai Positif',q:`<p>Nilai positif apa yang dapat diteladani dari kerja kelompok tersebut? <b>Pilih dua jawaban yang benar!</b></p>`,o:['Tidak mudah berprasangka buruk kepada teman','Menyalahkan teman ketika ada masalah','Mengerjakan tugas sendiri-sendiri','Bekerja sama menyelesaikan tugas tepat waktu'],ans:[0,3],
bh:`Laras tidak berprasangka buruk, dan mereka menyelesaikan diorama bersama tepat waktu ✅✅.`},
/* 21 */
{b:1,teks:'celengan',t:'bs',label:['Mendukung','Tidak Mendukung'],sub:'Alasan Pendukung Pendapat',q:`<p>Aisyah berpendapat bahwa "menabung dapat membahagiakan orang lain". Alasan mana yang mendukung pendapat tersebut berdasarkan teks? Pilih Mendukung atau Tidak Mendukung!</p>`,
o:['Uang tabungan Aisyah dipakai membeli tas dan sepatu untuk Fatimah.','Celengan Aisyah terbuat dari bambu buatan kakeknya.','Aisyah mulai menabung sejak kelas 3.'],ans:[true,false,false],
bh:`Hanya pernyataan 1 yang menunjukkan tabungan membahagiakan orang lain (Fatimah) ✅. Bahan celengan dan waktu mulai menabung adalah fakta lain yang tidak mendukung pendapat itu ❌❌`},
/* 22 */
{b:1,teks:'pojok',t:'pg',sub:'Manfaat (Simpulan)',q:`<p>Berdasarkan teks, apa manfaat utama adanya Pojok Baca di Masjid Al-Ikhlas?</p>`,o:['Agar Hafiz dapat bercerita tentang gunung berapi kepada adiknya','Meningkatkan minat baca anak-anak dan menambah wawasan mereka','Supaya anak-anak datang lebih awal ke masjid','Agar Kak Zahra bisa membuka rak buku setiap Ahad'],ans:1,
bh:`Paragraf terakhir menyimpulkan: sejak ada pojok baca, anak-anak lebih sering membaca. Pilihan A dan C hanya contoh kecil, bukan manfaat utama.`},
/* 23–24 */
{b:1,teks:'upacara',t:'pgk',sub:'Contoh Perilaku Disiplin',q:`<p>Manakah contoh perilaku disiplin yang sesuai dengan teks? <b>Pilih dua jawaban yang benar!</b></p>`,o:['Berbaris rapi sebelum pukul 07.00','Tetap berdiri tegap hingga upacara selesai walaupun panas','Meninggalkan barisan karena matahari terik','Mengobrol saat kepala sekolah memberi amanat'],ans:[0,1],
bh:`Berbaris sebelum upacara dimulai dan tetap tegap meski panas adalah perilaku disiplin ✅✅.`},
{b:1,teks:'upacara',t:'bs',sub:'Fungsi Kutipan',q:`<p>Apa fungsi kutipan "Upacara bukan sekadar berdiri di lapangan" dalam teks? Pilih Benar atau Salah!</p>`,
o:['Menjelaskan bahwa upacara hanya kegiatan berdiri di lapangan.','Memberi tahu bahwa upacara melatih disiplin, menghormati pahlawan, dan cinta tanah air.','Melarang siswa berdiri saat upacara.'],ans:[false,true,false],
bh:`Kalimat sesudahnya menjelaskan makna upacara: disiplin, menghormati pahlawan, dan cinta tanah air ✅. Kalimat itu justru menyangkal bahwa upacara <b>hanya</b> berdiri ❌, dan tidak berisi larangan ❌`},
/* 25 */
{b:1,teks:'celengan',t:'pgk',sub:'Kalimat Pendukung',q:`<p>Kalimat mana yang menunjukkan <b>manfaat</b> menabung dalam bacaan "Celengan Bambu Aisyah"? <b>Pilih dua jawaban yang benar!</b></p>`,o:['"Setiap hari ia menyisihkan Rp2.000 dari uang sakunya."','"Menabung mengajarkan kita berhemat … tabungan bisa dipakai menolong orang lain …"','"Saat kelas 6, Aisyah membelah celengannya."','"Ternyata menabung tidak hanya bermanfaat untuk diri sendiri, tetapi juga dapat membahagiakan orang lain."'],ans:[1,3],
bh:`Kalimat 2 dan 4 menyebutkan manfaat menabung ✅✅. Kalimat 1 dan 3 hanya menceritakan kegiatan.`},
/* 26–27 */
{b:1,teks:'puisi',t:'pg',sub:'Makna Larik Puisi',q:`<p>"Nasihatmu mengalir bagai air pancuran, menyegarkan hatiku yang kebingungan." Makna larik tersebut adalah …</p>`,o:['nasihat ayah menenangkan dan menuntun anak yang sedang bingung','ayah suka bermain air pancuran','ayah sering bercerita tentang pancuran','anak sering kehausan di rumah'],ans:0,
bh:`Air pancuran yang menyegarkan diumpamakan seperti nasihat ayah yang membuat hati anak tenang dan tidak bingung lagi.`},
{b:1,teks:'puisi',t:'pg',sub:'Pesan Puisi',q:`<p>Pesan yang ingin disampaikan dalam puisi "Ayah, Pohon Rindang di Halaman" adalah …</p>`,o:['Ayah tidak perlu bekerja','Cukup membalas jasa ayah dengan hadiah mahal','Kita harus menghormati ayah dan membalas jasanya dengan berbakti','Anak boleh membantah ayah setelah dewasa'],ans:2,
bh:`Bait terakhir: "kubalas jasamu dengan baktiku" dan permintaan maaf karena pernah membantah → pesan menghormati dan berbakti kepada ayah.`},
/* 28–30 */
{b:1,teks:'gamelan',t:'pg',sub:'Informasi Tersurat',q:`<p>Kapan UNESCO menetapkan gamelan sebagai Warisan Budaya Takbenda dunia?</p>`,o:['17 Agustus 1945','2 Oktober 2009','15 Desember 2021','28 Oktober 1928'],ans:2,
bh:`Bagian 1 (Pengertian): "UNESCO menetapkan gamelan sebagai Warisan Budaya Takbenda dunia pada 15 Desember 2021."`},
{b:1,teks:'gamelan',t:'bs',sub:'Alasan Pelestarian',q:`<p>Mengapa gamelan perlu dilestarikan? Pilih Benar atau Salah berdasarkan isi teks!</p>`,
o:['Karena gamelan telah diakui UNESCO sebagai warisan budaya dunia.','Karena satu orang dapat memainkan seluruh alat gamelan sendirian.','Karena bermain gamelan melatih kesabaran dan kekompakan.'],ans:[true,false,true],
bh:`Pengakuan UNESCO dan manfaat kekompakan disebut di teks ✅✅. Gamelan dimainkan banyak orang sekaligus ❌`},
{b:1,teks:'gamelan',t:'bs',sub:'Fungsi Gambar',q:`<p>Mengapa terdapat gambar "Berbagai alat musik tradisional dari berbagai daerah di Indonesia" pada teks? Pilih Benar atau Salah!</p>`,
o:['Menunjukkan bahwa alat musik tradisional Indonesia beragam sesuai daerahnya.','Menjelaskan langkah-langkah membuat gong dari awal sampai akhir.','Membuktikan bahwa alat musik modern tidak boleh dipelajari.'],ans:[true,false,false],
bh:`Gambar mendukung bagian 2 (alat musik daerah lain), yaitu keberagaman alat musik ✅. Teks tidak membahas cara membuat gong ❌ atau melarang musik modern ❌`}
]};
