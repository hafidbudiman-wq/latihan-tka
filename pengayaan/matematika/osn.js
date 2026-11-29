/* Tambahan soal Level Olimpiade (gaya OSN SD) – Matematika Pengayaan. Soal orisinal.
   Ditambahkan di akhir tiap topik (kunci soal lama tidak berubah). */
const OSN={
pola:[
{lv:3,sub:'barisan',t:'pg',q:`<p>Barisan 1, 1, 2, 3, 5, 8, 13, … dibentuk dengan menjumlahkan dua suku sebelumnya. Suku ke-12 adalah …</p>`,o:['144','89','233','121'],ans:0,
logika:`Setiap suku = jumlah dua suku sebelumnya (barisan Fibonacci).`,langkah:`1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, <b>144</b> (suku ke-12).`,cepat:`Tulis berurutan sambil menghitung nomornya. Jangan menebak pakai rumus.`,simpel:`Lanjutkan saja: 21, 34, 55, 89, 144.`},
{lv:3,sub:'barisan',t:'pg',q:`<p>Angka-angka 1234512345123451… ditulis terus berulang. Angka ke-2027 adalah …</p>`,o:['2','1','3','5'],ans:0,
logika:`Pola berulang setiap 5 angka.`,langkah:`2027 : 5 = 405 sisa 2 → angka ke-2 dalam pola, yaitu <b>2</b>.`,cepat:`Pola berulang → pakai sisa bagi panjang pola. Sisa 0 = angka terakhir pola.`,simpel:`Polanya 5 angka. 2027 dibagi 5 sisa 2, jadi angka ke-2 = 2.`},
{lv:3,sub:'deret',t:'pg',q:`<p>Hasil dari (2 + 4 + 6 + … + 100) − (1 + 3 + 5 + … + 99) adalah …</p>`,o:['50','100','0','2550'],ans:0,
logika:`Pasangkan suku-suku yang bersesuaian.`,langkah:`(2−1) + (4−3) + … + (100−99) = 1 × 50 pasang = <b>50</b>.`,cepat:`Jangan hitung masing-masing jumlah; pasangkan!`,simpel:`Setiap genap lebih 1 dari ganjil di sebelahnya, ada 50 pasang → 50.`},
{lv:3,sub:'gambar',t:'pg',q:`<p>Segitiga-segitiga disusun berderet dari batang korek (satu menghadap atas, berikutnya menghadap bawah, dan seterusnya): 1 segitiga = 3 batang, 2 segitiga = 5 batang, 3 segitiga = 7 batang. Berapa segitiga yang dapat dibuat dengan 101 batang?</p>`,o:['50','33','51','49'],ans:0,
logika:`Setiap segitiga baru hanya menambah 2 batang.`,langkah:`Batang = 2n + 1 → 2n + 1 = 101 → n = <b>50</b>.`,cepat:`Pengecoh 33 = 101 ÷ 3 (lupa ada batang bersama).`,simpel:`Rumusnya 2n + 1 = 101, jadi n = 50.`}
],
teori:[
{lv:3,sub:'sisa',t:'pg',q:`<p>Angka satuan dari 2<sup>2026</sup> + 3<sup>2026</sup> adalah …</p>`,o:['3','5','1','7'],ans:0,
logika:`Cari angka satuan masing-masing dengan siklus 4.`,langkah:`2026 : 4 sisa 2. Satuan 2ⁿ: 2,4,8,6 → urutan ke-2 = 4. Satuan 3ⁿ: 3,9,7,1 → urutan ke-2 = 9. 4 + 9 = 13 → satuan <b>3</b>.`,cepat:`Siklus 2, 3, 7, 8 semuanya panjang 4.`,simpel:`Satuannya 4 dan 9, dijumlah 13, angka satuannya 3.`},
{lv:3,sub:'faktor',t:'pg',q:`<p>Banyak bilangan dari 1 sampai 100 yang habis dibagi 3 <b>atau</b> 5 adalah …</p>`,o:['47','53','40','50'],ans:0,
logika:`Kelipatan 15 terhitung dua kali, jadi harus dikurangi sekali.`,langkah:`Kelipatan 3: 33. Kelipatan 5: 20. Kelipatan 15: 6. → 33 + 20 − 6 = <b>47</b>.`,cepat:`"atau" → jumlahkan lalu kurangi irisan.`,simpel:`33 + 20 lalu kurangi 6 yang dihitung dobel = 47.`},
{lv:3,sub:'faktor',t:'pg',q:`<p>25! artinya 1 × 2 × 3 × … × 25. Banyak angka 0 di bagian akhir hasil 25! adalah …</p>`,o:['6','5','2','4'],ans:0,
logika:`Setiap angka 0 di akhir berasal dari pasangan 2 × 5. Faktor 2 selalu lebih banyak, jadi hitung faktor 5.`,langkah:`Kelipatan 5: 5, 10, 15, 20, 25 → 5 bilangan. 25 = 5 × 5 menyumbang satu faktor 5 lagi → 5 + 1 = <b>6</b>.`,cepat:`n ÷ 5 + n ÷ 25 (bulatkan ke bawah).`,simpel:`Hitung banyak faktor 5: ada 6, jadi ada 6 angka nol.`},
{lv:3,sub:'fpb',t:'pg',q:`<p>FPB dua bilangan adalah 12 dan KPK-nya 180. Jika salah satu bilangan 36, bilangan yang lain adalah …</p>`,o:['60','48','72','15'],ans:0,
logika:`Hasil kali dua bilangan = FPB × KPK.`,langkah:`36 × x = 12 × 180 = 2160 → x = <b>60</b>. Cek: FPB(36, 60) = 12, KPK = 180 ✅`,cepat:`a × b = FPB × KPK.`,simpel:`12 × 180 = 2160, dibagi 36 = 60.`}
],
aljabar:[
{lv:3,sub:'cerita',t:'pg',q:`<p>Rata-rata 5 bilangan adalah 20. Setelah satu bilangan dihapus, rata-rata 4 bilangan sisanya menjadi 18. Bilangan yang dihapus adalah …</p>`,o:['28','2','20','38'],ans:0,
logika:`Rata-rata → ubah dulu ke jumlah.`,langkah:`Jumlah awal 5 × 20 = 100. Jumlah sisa 4 × 18 = 72. Dihapus = 100 − 72 = <b>28</b>.`,cepat:`Soal rata-rata berubah → selalu kerjakan dengan jumlah.`,simpel:`Jumlah 100 jadi 72, berarti yang dihapus 28.`},
{lv:3,sub:'umur',t:'pg',q:`<p>Jumlah umur ayah dan anaknya sekarang 50 tahun. Lima tahun lagi, umur ayah tiga kali umur anaknya. Umur anak sekarang adalah … tahun.</p>`,o:['10','15','12','8'],ans:0,
logika:`Lima tahun lagi jumlah umur mereka 50 + 10 = 60.`,langkah:`Saat itu: anak 1 bagian, ayah 3 bagian → 4 bagian = 60 → anak 15. Sekarang anak 15 − 5 = <b>10</b>. Cek: ayah 40, lima tahun lagi 45 = 3 × 15 ✅`,cepat:`Geser jumlah umur ke waktu yang perbandingannya diketahui.`,simpel:`5 tahun lagi jumlahnya 60, anak 15. Sekarang anak 10 tahun.`},
{lv:3,sub:'simbol',t:'pg',q:`<p>Jika ★ + ■ = 15 dan ★ − ■ = 3, maka ★ × ■ = …</p>`,o:['54','45','36','27'],ans:0,
logika:`Jumlah dan selisih diketahui → bilangan besar = (jumlah + selisih) ÷ 2.`,langkah:`★ = (15 + 3) ÷ 2 = 9, ■ = 6. ★ × ■ = <b>54</b>.`,cepat:`Besar = (J + S) ÷ 2, kecil = (J − S) ÷ 2.`,simpel:`★ = 9 dan ■ = 6, dikali jadi 54.`},
{lv:3,sub:'cerita',t:'pg',q:`<p>Uang Ani dan Budi seluruhnya Rp70.000. Setelah Ani memberi Budi Rp10.000, uang mereka menjadi sama banyak. Uang Ani mula-mula adalah …</p>`,o:['Rp45.000','Rp35.000','Rp40.000','Rp50.000'],ans:0,
logika:`Setelah memberi, masing-masing memegang setengah dari total.`,langkah:`Akhir: masing-masing 35.000. Ani mula-mula 35.000 + 10.000 = <b>Rp45.000</b> (Budi 25.000).`,cepat:`Pikir terbalik dari keadaan akhir.`,simpel:`Akhirnya masing-masing 35 ribu. Ani tadi memberi 10 ribu, jadi awalnya 45 ribu.`}
],
rasio:[
{lv:3,sub:'cepat',t:'pg',q:`<p>Kereta sepanjang 200 m melaju 20 m/detik melewati terowongan sepanjang 400 m. Waktu sejak ujung depan kereta masuk sampai seluruh kereta keluar terowongan adalah …</p>`,o:['30 detik','20 detik','10 detik','40 detik'],ans:0,
logika:`Agar seluruh kereta keluar, ujung depan harus menempuh panjang terowongan + panjang kereta.`,langkah:`Jarak = 400 + 200 = 600 m → 600 ÷ 20 = <b>30 detik</b>.`,cepat:`Benda panjang melewati sesuatu → tambahkan panjang bendanya.`,simpel:`Jaraknya 600 m (terowongan + kereta), dibagi 20 = 30 detik.`},
{lv:3,sub:'cepat',t:'pg',q:`<p>Pukul 07.00 Adi bersepeda dari rumah dengan kecepatan 12 km/jam. Pukul 07.30 kakaknya menyusul naik motor di jalan yang sama dengan kecepatan 36 km/jam. Kakak menyusul Adi pukul …</p>`,o:['07.45','08.00','07.40','08.15'],ans:0,
logika:`Susul-menyusul → kecepatan dikurangkan.`,langkah:`Pukul 07.30 Adi sudah 6 km di depan. Selisih kecepatan 36 − 12 = 24 km/jam → 6 ÷ 24 = ¼ jam = 15 menit → <b>07.45</b>.`,cepat:`Waktu menyusul = jarak awal ÷ (v₂ − v₁).`,simpel:`Adi unggul 6 km, kakak lebih cepat 24 km/jam, jadi butuh 15 menit.`},
{lv:3,sub:'kerja',t:'pg',q:`<p>Pak Ali dapat menyelesaikan pagar dalam 12 hari, sedangkan Pak Budi dalam 6 hari. Pak Ali bekerja sendirian selama 3 hari, lalu Pak Budi ikut membantu sampai selesai. Seluruh pekerjaan selesai dalam … hari.</p>`,o:['6','5','7','4,5'],ans:0,
logika:`Hitung bagian pekerjaan per hari.`,langkah:`3 hari Pak Ali = ${F(3,12)} = ${F(1,4)} selesai. Sisa ${F(3,4)}. Bersama per hari ${F(1,12)} + ${F(2,12)} = ${F(1,4)} → 3 hari lagi. Total 3 + 3 = <b>6</b> hari.`,cepat:`Misalkan pekerjaan = 12 bagian: Ali 1/hari, Budi 2/hari.`,simpel:`Ali sudah 3 bagian dari 12. Sisa 9 bagian, berdua 3 bagian per hari → 3 hari. Total 6.`},
{lv:3,sub:'banding',t:'pg',q:`<p>Perbandingan kelereng A : B = 2 : 3 dan B : C = 4 : 5. Jumlah kelereng ketiganya 105. Kelereng C adalah …</p>`,o:['45','36','24','35'],ans:0,
logika:`Samakan nilai B pada kedua perbandingan.`,langkah:`A : B = 8 : 12, B : C = 12 : 15 → A : B : C = 8 : 12 : 15 (35 bagian). 1 bagian = 3 → C = <b>45</b>.`,cepat:`Samakan B dengan KPK(3, 4) = 12.`,simpel:`Perbandingannya 8 : 12 : 15. Total 35 bagian = 105, jadi C = 15 × 3 = 45.`}
],
geo:[
{lv:3,sub:'sudut',t:'pg',q:`<p>Sudut terkecil antara jarum jam dan jarum menit pada pukul 09.20 adalah …</p>`,o:['160°','150°','170°','140°'],ans:0,
logika:`Jarum jam ikut bergeser 0,5° per menit.`,langkah:`Jarum menit: 20 × 6° = 120°. Jarum jam: 9 × 30° + 20 × 0,5° = 280°. Selisih 160° (lebih kecil dari 180°) → <b>160°</b>.`,cepat:`|30 × jam − 5,5 × menit| = |270 − 110| = 160.`,simpel:`Pakai rumus 30 × 9 − 5,5 × 20 = 160°.`},
{lv:3,sub:'arsir',t:'pg',q:`<p>Titik-titik tengah keempat sisi sebuah persegi bersisi 10 cm dihubungkan sehingga membentuk persegi baru di dalamnya. Luas persegi baru adalah …</p>`,o:['50 cm²','25 cm²','75 cm²','40 cm²'],ans:0,
logika:`Persegi baru memotong 4 segitiga siku-siku di pojok.`,langkah:`Tiap segitiga pojok: ½ × 5 × 5 = 12,5. Empat segitiga = 50. Persegi baru = 100 − 50 = <b>50 cm²</b>.`,cepat:`Persegi dari titik tengah = setengah luas persegi asal.`,simpel:`Luasnya selalu setengah persegi besar: 100 ÷ 2 = 50.`},
{lv:3,sub:'segi',t:'pg',q:`<p>Setiap sudut dalam sebuah segi-n beraturan besarnya 140°. Nilai n adalah …</p>`,o:['9','8','10','7'],ans:0,
logika:`Sudut luar = 180° − sudut dalam, dan jumlah semua sudut luar = 360°.`,langkah:`Sudut luar = 40° → n = 360 ÷ 40 = <b>9</b>.`,cepat:`n = 360 ÷ (180 − sudut dalam).`,simpel:`Sudut luarnya 40°, dan 360 ÷ 40 = 9.`},
{lv:3,sub:'arsir',t:'pg',q:`<p>Di dalam persegi bersisi 28 cm terdapat 4 lingkaran sama besar berjari-jari 7 cm yang tersusun 2 × 2 dan saling bersinggungan. Luas daerah persegi di luar keempat lingkaran adalah … (π = 22/7)</p>`,o:['168 cm²','616 cm²','196 cm²','112 cm²'],ans:0,
logika:`Luas sisa = luas persegi − luas semua lingkaran.`,langkah:`Persegi = 784. Satu lingkaran = 22/7 × 49 = 154, empat = 616. Sisa = 784 − 616 = <b>168 cm²</b>.`,cepat:`Sisa selalu 3/14 dari luas persegi: 3/14 × 784 = 168.`,simpel:`784 − 616 = 168 cm².`}
],
ruang:[
{lv:3,sub:'kubus',t:'pg',q:`<p>Kubus besar 5×5×5 dicat seluruh permukaannya, lalu dipotong menjadi 125 kubus kecil. Banyak kubus kecil yang tepat <b>satu sisinya</b> bercat adalah …</p>`,o:['54','36','27','96'],ans:0,
logika:`Kubus bercat satu sisi ada di bagian tengah setiap muka (tidak di rusuk).`,langkah:`Tiap muka: (5 − 2)² = 9 kubus. 6 muka × 9 = <b>54</b>.`,cepat:`1 sisi = 6(n − 2)².`,simpel:`Setiap muka punya 9 kubus tengah, ada 6 muka → 54.`},
{lv:3,sub:'volume',t:'pg',q:`<p>Akuarium beralas 50 cm × 40 cm berisi air setinggi 30 cm. Seluruh air dipindahkan ke wadah berbentuk kubus berusuk 50 cm. Tinggi air di wadah kubus adalah …</p>`,o:['24 cm','30 cm','12 cm','20 cm'],ans:0,
logika:`Volume air tetap, yang berubah luas alasnya.`,langkah:`Volume = 50 × 40 × 30 = 60.000 cm³. Alas kubus 50 × 50 = 2.500 → tinggi = 60.000 ÷ 2.500 = <b>24 cm</b>.`,cepat:`Tinggi baru = volume ÷ luas alas baru.`,simpel:`Airnya 60.000 cm³, dibagi alas 2.500 = 24 cm.`},
{lv:3,sub:'volume',t:'pg',q:`<p>Kubus-kubus kecil disusun menjadi menara bertingkat: lapisan paling atas 1×1, di bawahnya 2×2, lalu 3×3, dan paling bawah 4×4. Banyak kubus kecil seluruhnya adalah …</p>`,o:['30','16','20','64'],ans:0,
logika:`Jumlahkan kubus setiap lapisan.`,langkah:`1 + 4 + 9 + 16 = <b>30</b>.`,cepat:`Jumlah bilangan kuadrat 1² + 2² + 3² + 4².`,simpel:`1 + 4 + 9 + 16 = 30.`},
{lv:3,sub:'kubus',t:'bs',q:`<p>Kubus 3×3×3 dicat seluruh permukaannya, lalu dipotong menjadi 27 kubus kecil. Tentukan Benar atau Salah!</p>`,o:['Ada 8 kubus kecil yang tiga sisinya bercat.','Ada 6 kubus kecil yang tepat satu sisinya bercat.','Tidak ada kubus kecil yang bebas dari cat.'],ans:[true,true,false],
logika:`Hitung tiap jenis: pojok, rusuk, tengah muka, inti.`,langkah:`Pojok = 8 ✅ · Tengah muka = 6 × 1 = 6 ✅ · Inti = (3 − 2)³ = 1 kubus tanpa cat ❌`,cepat:`8 + 12 + 6 + 1 = 27 ✔`,simpel:`Ada 1 kubus di tengah-tengah yang tidak kena cat.`}
],
hitung:[
{lv:3,sub:'kaidah',t:'pg',q:`<p>Dari pojok kiri bawah ke pojok kanan atas sebuah petak jalan berukuran 3 kotak (mendatar) × 2 kotak (tegak), kita hanya boleh berjalan ke <b>kanan</b> atau ke <b>atas</b> mengikuti garis. Banyak jalur berbeda adalah …</p>`,o:['10','6','5','12'],ans:0,
logika:`Setiap jalur = 3 langkah kanan (K) dan 2 langkah atas (A) dalam urutan berbeda.`,langkah:`Banyak susunan KKKAA = 5! ÷ (3! × 2!) = 120 ÷ 12 = <b>10</b>. Bisa juga dengan menjumlahkan angka di setiap titik.`,cepat:`Tulis angka di tiap titik persimpangan = jumlah angka dari kiri + dari bawah.`,simpel:`Ada 10 cara menyusun 3 "kanan" dan 2 "atas".`},
{lv:3,sub:'peluang',t:'pg',q:`<p>Sebuah kantong berisi 3 bola merah dan 2 bola biru. Dua bola diambil sekaligus secara acak. Peluang keduanya merah adalah …</p>`,o:['3/10','3/5','9/25','1/2'],ans:0,
logika:`Hitung pasangan merah-merah dibagi semua pasangan.`,langkah:`Semua pasangan dari 5 bola = 5 × 4 ÷ 2 = 10. Pasangan merah-merah dari 3 bola = 3. Peluang = <b>${F(3,10)}</b>.`,cepat:`Cara lain: ${F(3,5)} × ${F(2,4)} = ${F(6,20)} = ${F(3,10)}.`,simpel:`Ada 3 pasangan merah dari 10 pasangan, jadi 3/10.`},
{lv:3,sub:'salaman',t:'pg',q:`<p>Enam titik terletak pada sebuah lingkaran. Banyak segitiga yang dapat dibuat dengan titik-titik sudut dari keenam titik tersebut adalah …</p>`,o:['20','18','120','15'],ans:0,
logika:`Setiap pilihan 3 titik membentuk satu segitiga (tidak ada 3 titik segaris pada lingkaran).`,langkah:`Pilih 3 dari 6: 6 × 5 × 4 ÷ (3 × 2 × 1) = <b>20</b>.`,cepat:`Pengecoh 120 = lupa membagi urutan (3! = 6).`,simpel:`Memilih 3 titik dari 6 ada 20 cara.`},
{lv:3,sub:'kaidah',t:'pg',q:`<p>Banyak susunan huruf berbeda yang dapat dibuat dari huruf-huruf kata <b>KAKAK</b> adalah …</p>`,o:['10','120','20','60'],ans:0,
logika:`Ada huruf yang sama: K tiga kali, A dua kali.`,langkah:`5! ÷ (3! × 2!) = 120 ÷ 12 = <b>10</b>.`,cepat:`Cukup tentukan posisi 2 huruf A dari 5 tempat: 5 × 4 ÷ 2 = 10.`,simpel:`Pilih 2 tempat untuk huruf A dari 5 tempat: 10 cara.`}
],
logika:[
{lv:3,sub:'urut',t:'pg',q:`<p>Lima anak lomba lari. Budi finis pertama, Edo finis terakhir, dan Cici tepat di urutan ke-3. Ani finis tidak tepat di belakang Budi. Doni finis di urutan ke …</p>`,o:['2','4','3','1'],ans:0,
logika:`Isi posisi yang pasti dulu, lalu gunakan petunjuk sisanya.`,langkah:`Posisi 1 Budi, 3 Cici, 5 Edo. Sisa 2 dan 4 untuk Ani dan Doni. Ani bukan ke-2 (tidak tepat di belakang Budi) → Ani ke-4, Doni ke-<b>2</b>.`,cepat:`Buat 5 kotak, isi yang pasti dulu.`,simpel:`Yang tersisa posisi 2 dan 4. Ani tidak boleh ke-2, jadi Doni ke-2.`},
{lv:3,sub:'urut',t:'pg',q:`<p>Tanggal 1 Januari 2027 jatuh pada hari Jumat. Tanggal 17 Agustus 2027 jatuh pada hari …</p>`,o:['Selasa','Senin','Rabu','Kamis'],ans:0,
logika:`Hitung selisih hari, lalu sisa bagi 7.`,langkah:`Jan 31, Feb 28, Mar 31, Apr 30, Mei 31, Jun 30, Jul 31 = 212 hari → 1 Agustus = hari ke-213. 17 Agustus = hari ke-229. Selisih dari 1 Januari = 228 hari = 32 × 7 + 4 → Jumat + 4 = <b>Selasa</b>.`,cepat:`Kumpulkan sisa bagi 7 tiap bulan: 31→3, 30→2, 28→0.`,simpel:`Jaraknya 228 hari = 32 minggu lebih 4 hari. Jumat maju 4 hari = Selasa.`},
{lv:3,sub:'jujur',t:'pg',q:`<p>Di sebuah pulau, ksatria selalu berkata jujur dan penipu selalu berbohong. A berkata, "Kami berdua (aku dan B) adalah penipu." Siapakah A dan B?</p>`,o:['A penipu, B ksatria','A ksatria, B penipu','Keduanya penipu','Keduanya ksatria'],ans:0,
logika:`Uji kemungkinan A ksatria atau penipu.`,langkah:`Jika A ksatria, ucapannya benar → A penipu (bertentangan ❌). Jadi A penipu dan ucapannya salah → tidak benar bahwa keduanya penipu → B <b>ksatria</b>.`,cepat:`Ksatria tidak mungkin berkata "aku penipu".`,simpel:`A pasti penipu. Karena ucapannya bohong, B bukan penipu → B ksatria.`},
{lv:3,sub:'sarang',t:'pg',q:`<p>Dari bilangan 1 sampai 10, paling sedikit berapa bilangan yang harus diambil agar <b>pasti</b> ada dua bilangan yang jumlahnya 11?</p>`,o:['6','5','7','11'],ans:0,
logika:`Buat "sarang" berupa pasangan yang jumlahnya 11.`,langkah:`Pasangan: (1,10), (2,9), (3,8), (4,7), (5,6) → 5 sarang. Terburuk: ambil 1 dari tiap pasangan (5 bilangan). Bilangan ke-<b>6</b> pasti melengkapi satu pasangan.`,cepat:`Banyak sarang + 1.`,simpel:`Ada 5 pasangan. Ambil 5 bisa belum ada pasangan, yang ke-6 pasti ada.`}
]
};
TOPIK.forEach(t=>{if(OSN[t.id])t.soal.push(...OSN[t.id])});
