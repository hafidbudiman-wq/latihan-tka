/* Simulasi ASAS Bahasa Inggris Kelas 6 – Semester 1 (soal orisinal)
   Materi mengikuti Super Minds 6 (2nd ed.): Back to school, Unit 1–4. */
const PAKET={
id:'en-1',mapel:'Bahasa Inggris',judul:'Simulasi ASAS Bahasa Inggris Semester 1',ket:'Super Minds 6 · Back to school – Unit 4 · already/yet, which/who/where, for/since, need to, will, past passive, could, present continuous (future)',
waktu:80,acak:true,warna:['#0c8599','#3bc9db','#e3fafc'],
bagian:['Vocabulary & Grammar','Reading'],
teks:{
cove:`<h4>Captain Sari and the Hidden Cove</h4>
<p>Captain Sari has sailed the seas for twenty years. Her crew has worked with her since they were young. Last month, they found an old map in a wooden chest. The map was drawn by a famous pirate a long time ago.</p>
<p>The map showed a small island with a hidden cove. When they arrived, they found a lot of gold coins and a few silver cups. "This treasure belongs to the people of the island," said Captain Sari. "We need to give it back." The crew agreed. The island people were so happy that they invited the crew to a big dinner.</p>`,
games:`<h4>Our Sports Day Plans</h4>
<p class="ni">Hi Bima,</p>
<p>Guess what? Our school is having a Mini Olympics next Friday! I'm taking part in the high jump and the 100-metre race. My sister Nadia is doing gymnastics. She has practised every day since the holiday.</p>
<p>The weather could be very hot, so the teachers are starting the games at seven o'clock in the morning. We don't need to bring lunch because the school will give us food. Can you come and watch? It will be fun!</p>
<p class="ni">Your friend,<br>Daffa</p>`,
egypt:`<h4>A Trip Back in Time</h4>
<p>In our history lesson, we learned about Ancient Egypt. The pyramids were built more than 4,500 years ago. They were made of huge stone blocks. Each block was moved by many workers.</p>
<p>The pharaohs were buried in tombs with a lot of treasure. People also put a little food and a few toys in the tombs. They believed the pharaoh would need them in the next life. Today, many of these objects are kept in museums so that everyone can learn about them.</p>`,
station:`<h4>Announcement at Gambir Station</h4>
<p>Good morning, passengers. The Argo train to Yogyakarta is leaving from Platform 3 at 8.15. Passengers need to show their tickets before they get on the train. Please keep your luggage with you at all times.</p>
<p>The journey will take about six hours. There is a restaurant car in the middle of the train, so you don't need to bring food. Snacks and drinks will be sold there. Please don't forget to take all your things when you get off. We hope you have a pleasant journey!</p>`
},
soal:[
{b:0,t:'pg',sub:'Vocabulary',q:`<p>Please put your rubbish in the ___ next to the bench.</p>`,o:['bin','fence','gate','path'],ans:0,bh:`bin = tempat sampah.`},
{b:0,t:'pg',sub:'already / yet',q:`<p>"Is Rina coming?" "She has ___ left. She is on her way now."</p>`,o:['already','yet','since','for'],ans:0,bh:`Kalimat positif → already, letaknya sebelum V3.`},
{b:0,t:'pg',sub:'already / yet',q:`<p>I haven't read the new library book ___.</p>`,o:['yet','already','ever','since'],ans:0,bh:`Kalimat negatif → yet di akhir.`},
{b:0,t:'pg',sub:'which / who / where',q:`<p>The canteen is the place ___ we buy snacks.</p>`,o:['where','who','which','what'],ans:0,bh:`Tempat + kalimat lengkap → where.`},
{b:0,t:'pg',sub:'which / who / where',q:`<p>I like the robot ___ can draw pictures.</p>`,o:['which','who','where','when'],ans:0,bh:`robot = benda → which.`},
{b:0,t:'pg',sub:'Vocabulary: Pirates',q:`<p>The pirates kept their gold coins in a big wooden ___.</p>`,o:['chest','parrot','flag','sword'],ans:0,bh:`chest = peti.`},
{b:0,t:'pg',sub:'for / since',q:`<p>Ayu has had her bicycle ___ two years.</p>`,o:['for','since','ago','in'],ans:0,bh:`two years = lamanya → for.`},
{b:0,t:'pg',sub:'How long',q:`<p>"___ have you lived in this house?" "Since I was a baby."</p>`,o:['How long','How old','How much','When did'],ans:0,bh:`Jawaban "since …" → How long.`},
{b:0,t:'bs',sub:'for / since',q:`<p>Tentukan Benar atau Salah!</p>`,o:['They have been friends since 2022.','He has studied English since three years.','I have known Mr Budi for a long time.'],ans:[true,false,true],bh:`three years = lamanya → harus for ❌.`},
{b:0,t:'pg',sub:'Vocabulary: Travel',q:`<p>Don't forget to put on your ___ when you sit in the car.</p>`,o:['seat belt','platform','luggage','ticket'],ans:0,bh:`seat belt = sabuk pengaman.`},
{b:0,t:'pg',sub:'need to',q:`<p>The tickets are free, so we ___ pay.</p>`,o:['don\'t need to','need to','needs to','will need'],ans:0,bh:`Gratis → tidak perlu bayar.`},
{b:0,t:'pg',sub:'will / won\'t',q:`<p>I think flying taxis ___ be very expensive at first.</p>`,o:['will','are','did','have'],ans:0,bh:`Prediksi → will + V1.`},
{b:0,t:'pg',sub:'Past passive',q:`<p>This mummy ___ in a tomb near the river Nile.</p>`,o:['was found','found','were found','is find'],ans:0,bh:`Tunggal + passive lampau → was + V3.`},
{b:0,t:'pg',sub:'a few / a little',q:`<p>Can I have ___ sugar in my tea, please?</p>`,o:['a little','a few','many','few'],ans:0,bh:`sugar tak terhitung → a little.`},
{b:0,t:'pg',sub:'could',q:`<p>Look at those dark clouds. It ___ rain soon.</p>`,o:['could','did','has','was'],ans:0,bh:`Kemungkinan → could + V1.`},
{b:0,t:'pg',sub:'Present continuous (future)',q:`<p>Rafi ___ in a swimming competition next Saturday.</p>`,o:['is swimming','swam','swims','has swum'],ans:0,bh:`Rencana pasti di masa depan → is + V-ing.`},
{b:0,t:'pg',sub:'Vocabulary: Sports',q:`<p>In ___, people use oars to move a boat on the water.</p>`,o:['rowing','diving','cycling','javelin'],ans:0,bh:`rowing = dayung.`},
{b:0,t:'pg',sub:'Vocabulary: School',q:`<p>The ___ is the room where we can borrow books and read quietly.</p>`,o:['library','canteen','playground','staffroom'],ans:0,bh:`library = perpustakaan.`},
{b:0,t:'pgk',sub:'which / who / where',q:`<p>Which sentences are correct? <b>Pilih dua jawaban!</b></p>`,o:['The girl who won the race is my cousin.','This is the museum where we saw the mummy.','He is the man which sells ice cream.','I lost the pen where my dad gave me.'],ans:[0,1],bh:`Orang → who ✅, tempat → where ✅. "the man which" ❌ (orang → who). "the pen where" ❌ (benda → which).`},
{b:0,t:'pg',sub:'Past passive',q:`<p>All the letters ___ by the postman yesterday morning.</p>`,o:['were delivered','was delivered','delivered','are deliver'],ans:0,bh:`letters (jamak) + lampau → were + V3 (delivered).`},
{b:0,t:'bs',sub:'need to',q:`<p>Tentukan Benar atau Salah!</p>`,o:['You need to wear a helmet when you ride a motorbike.','We don\'t need to hurry. The bus leaves in an hour.','She need to study for the test tomorrow.'],ans:[true,true,false],bh:`She (orang ketiga tunggal) → needs to ❌.`},
{b:0,t:'pg',sub:'already / yet',q:`<p>"Have you finished your science project ___?" "No, not yet."</p>`,o:['yet','already','since','for'],ans:0,bh:`Kalimat tanya present perfect → yet di akhir kalimat.`},
{b:1,teks:'cove',t:'pg',sub:'Detail',q:`<p>How long has Captain Sari sailed the seas?</p>`,o:['For twenty years','Since last month','For a few days','Since she found the map'],ans:0,bh:`"Captain Sari has sailed the seas for twenty years."`},
{b:1,teks:'cove',t:'pg',sub:'Past passive',q:`<p>Who drew the map?</p>`,o:['A famous pirate','Captain Sari','The crew','The island people'],ans:0,bh:`"The map was drawn by a famous pirate."`},
{b:1,teks:'cove',t:'bs',sub:'True / False',q:`<p>Tentukan Benar atau Salah sesuai teks!</p>`,o:['The crew found more gold coins than silver cups.','Captain Sari kept the treasure for herself.','The island people invited the crew to dinner.'],ans:[true,false,true],bh:`a lot of gold coins > a few silver cups ✅. Harta dikembalikan ❌. Ada undangan makan malam ✅.`},
{b:1,teks:'cove',t:'pg',sub:'Value',q:`<p>What is the value (moral) of the story?</p>`,o:['Being honest','Being fast','Being rich','Being brave in a fight'],ans:0,bh:`Mengembalikan harta kepada pemiliknya = jujur (being honest), sesuai value Unit 1.`},
{b:1,teks:'games',t:'pg',sub:'Detail',q:`<p>When is the Mini Olympics?</p>`,o:['Next Friday','Last Friday','Every day','In the holiday'],ans:0,bh:`"Our school is having a Mini Olympics next Friday!"`},
{b:1,teks:'games',t:'pg',sub:'Reason',q:`<p>Why are the games starting at seven o'clock?</p>`,o:['Because the weather could be very hot.','Because the students need to bring lunch.','Because Nadia is doing gymnastics.','Because Bima is coming.'],ans:0,bh:`"The weather could be very hot, so the teachers are starting the games at seven o'clock."`},
{b:1,teks:'games',t:'pgk',sub:'Detail',q:`<p>Which events is Daffa taking part in? <b>Pilih dua jawaban!</b></p>`,o:['high jump','100-metre race','gymnastics','diving'],ans:[0,1],bh:`"I'm taking part in the high jump and the 100-metre race." Gymnastics adalah lomba Nadia.`},
{b:1,teks:'games',t:'pg',sub:'Text type',q:`<p>What kind of text is it?</p>`,o:['A letter/email to a friend','A news report','A recipe','A poem'],ans:0,bh:`Ada salam pembuka (Hi Bima) dan penutup (Your friend, Daffa).`},
{b:1,teks:'egypt',t:'pg',sub:'Detail',q:`<p>What were the pyramids made of?</p>`,o:['Huge stone blocks','Gold coins','Wood','Sand and water'],ans:0,bh:`"They were made of huge stone blocks."`},
{b:1,teks:'egypt',t:'pg',sub:'Reason',q:`<p>Why did people put food and toys in the tombs?</p>`,o:['They believed the pharaoh would need them in the next life.','They wanted to sell them later.','They had too many toys at home.','The museum asked them to.'],ans:0,bh:`"They believed the pharaoh would need them in the next life."`},
{b:1,teks:'egypt',t:'pg',sub:'Vocabulary in context',q:`<p>"The pharaohs were <u>buried</u> in tombs." The underlined word means …</p>`,o:['dikuburkan','dibangun','dijual','dicuri'],ans:0,bh:`buried = dikuburkan (bury – buried).`},
{b:1,teks:'egypt',t:'bs',sub:'True / False',q:`<p>Tentukan Benar atau Salah sesuai teks!</p>`,o:['The pyramids were built less than 1,000 years ago.','Each stone block was moved by many workers.','Today we can see objects from the tombs in museums.'],ans:[false,true,true],bh:`Lebih dari 4.500 tahun lalu ❌. Pernyataan 2 dan 3 sesuai teks ✅✅.`},
{b:1,teks:'egypt',t:'pg',sub:'Main idea',q:`<p>What is the text mainly about?</p>`,o:['The pyramids and tombs of Ancient Egypt','How to visit a museum','A pharaoh\'s favourite food','Modern Egyptian cities'],ans:0,bh:`Seluruh teks membahas piramida dan makam firaun.`},
{b:1,teks:'station',t:'pg',sub:'Detail',q:`<p>Where is the train to Yogyakarta leaving from?</p>`,o:['Platform 3','Platform 8','The restaurant car','Gambir Market'],ans:0,bh:`"The Argo train to Yogyakarta is leaving from Platform 3 at 8.15."`},
{b:1,teks:'station',t:'pg',sub:'need to',q:`<p>What do passengers need to do before they get on the train?</p>`,o:['Show their tickets','Buy some snacks','Bring their own food','Leave their luggage'],ans:0,bh:`"Passengers need to show their tickets before they get on the train."`},
{b:1,teks:'station',t:'bs',sub:'True / False',q:`<p>Tentukan Benar atau Salah sesuai teks!</p>`,o:['The journey will take about six hours.','Passengers need to bring their own food.','Snacks and drinks will be sold in the restaurant car.'],ans:[true,false,true],bh:`"you don't need to bring food" ❌. Pernyataan 1 dan 3 sesuai teks ✅✅.`},
{b:1,teks:'station',t:'pg',sub:'Vocabulary in context',q:`<p>"Please keep your <u>luggage</u> with you at all times." The underlined word means …</p>`,o:['barang bawaan / koper','tiket kereta','tempat duduk','makanan ringan'],ans:0,bh:`luggage = barang bawaan (tas, koper).`},
{b:1,teks:'station',t:'pg',sub:'Purpose',q:`<p>What is the purpose of the text?</p>`,o:['To give information to train passengers','To tell a funny story about a train','To sell train tickets online','To describe the city of Yogyakarta'],ans:0,bh:`Teks berupa pengumuman (announcement) yang memberi informasi kepada penumpang.`}
]};
