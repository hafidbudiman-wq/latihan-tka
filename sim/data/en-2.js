/* Simulasi ASAS Bahasa Inggris Kelas 6 – Semester 2 (soal orisinal) */
const PAKET={
id:'en-2',mapel:'Bahasa Inggris',judul:'Simulasi ASAS Bahasa Inggris Semester 2',ket:'Future (will / going to), jobs & dreams, comparison, places & directions, invitation & announcement',
waktu:60,acak:true,warna:['#5f3dc4','#9775fa','#f3f0ff'],
bagian:['Vocabulary & Grammar','Reading'],
teks:{
dream:`<h4>My Dream</h4>
<p>My name is Farhan. I am in grade 6. When I grow up, I want to be an architect. I love drawing houses and buildings since I was little.</p>
<p>Next year, I am going to join a drawing club at my new school. I will practice drawing every weekend. I will also study math hard, because architects need math to design strong buildings.</p>
<p>In the future, I will design a beautiful mosque and a big library for my city. I hope my dream will come true.</p>`,
map:`<p class="ni"><b>Town Map (from the bus station)</b></p>
<table><tr><td></td><td style="text-align:center">Library</td><td></td><td style="text-align:center">Hospital</td></tr>
<tr><td style="text-align:center">🚌 Bus Station →</td><td colspan="3" style="text-align:center">═════ Jalan Merdeka ═════</td></tr>
<tr><td></td><td style="text-align:center">Bakery</td><td style="text-align:center">Bank</td><td style="text-align:center">Post Office</td></tr></table>
<p class="ni" style="font-size:13px">Library is opposite the Bakery. Hospital is opposite the Post Office. The Bank is between the Bakery and the Post Office.</p>`,
ann:`<p style="text-align:center" class="ni"><b>ANNOUNCEMENT</b></p>
<p class="ni">To all grade 6 students,<br>The school will hold a <b>Career Day</b> on Thursday, 10 April, at 8 a.m. in the school hall. A doctor, a pilot, and a chef will talk about their jobs. Please prepare one question for the speakers and bring a notebook.<br>Students must not bring snacks into the hall.<br><br>The Principal</p>`,
cmp:`<p class="ni"><b>Three Pets</b></p><table><tr><th>Pet</th><th>Age</th><th>Weight</th><th>Price</th></tr><tr><td>Rabbit</td><td>1 year</td><td>2 kg</td><td>Rp300.000</td></tr><tr><td>Cat</td><td>3 years</td><td>4 kg</td><td>Rp500.000</td></tr><tr><td>Hamster</td><td>6 months</td><td>0.1 kg</td><td>Rp75.000</td></tr></table>`,
inv:`<p style="text-align:center" class="ni"><b>You're Invited! 🎓</b></p>
<p class="ni">Dear Classmates,<br>Please come to our <b>Graduation Farewell Party</b>.<br>Date: Saturday, 21 June<br>Time: 9 a.m. – 12 p.m.<br>Place: Bougenville Restaurant, Jl. Sudirman No. 5<br>Please bring a small gift (max Rp20.000) for gift exchange.<br>Please confirm before 15 June to Nisa (class leader).</p>`
},
soal:[
/* ===== VOCABULARY & GRAMMAR ===== */
{b:0,t:'pg',sub:'Future (will)',q:`<p>Don't worry, I ___ call you tonight.</p>`,o:['will','was','did','am'],ans:0,bh:`tonight = masa depan, janji → <b>will</b> + verb 1.`},
{b:0,t:'pg',sub:'Be going to',q:`<p>We ___ going to visit the museum next Sunday.</p>`,o:['are','is','am','were'],ans:0,bh:`we + <b>are</b> going to.`},
{b:0,t:'pg',sub:'Future (will)',q:`<p>Ani will ___ her homework after dinner.</p>`,o:['do','does','did','doing'],ans:0,bh:`will + verb 1 (bentuk asli) → <b>do</b>.`},
{b:0,t:'pg',sub:'Negative Future',q:`<p>It is raining. We ___ play football this afternoon.</p>`,o:["won't","didn't","weren't","doesn't"],ans:0,bh:`Masa depan negatif → <b>won't</b> (will not) + verb 1.`},
{b:0,t:'pg',sub:'Jobs',q:`<p>A person who cooks food in a restaurant is a …</p>`,o:['chef','farmer','pilot','tailor'],ans:0,bh:`cooks food in a restaurant → <b>chef</b> (koki).`},
{b:0,t:'pg',sub:'Jobs',q:`<p>A tailor uses ___ to make clothes.</p>`,o:['a sewing machine','a stethoscope','a hoe','a steering wheel'],ans:0,bh:`tailor = penjahit → menjahit dengan <b>sewing machine</b>.`},
{b:0,t:'pg',sub:'Article a / an',q:`<p>My uncle is ___ engineer, and my aunt is ___ nurse.</p>`,o:['an – a','a – an','an – an','a – a'],ans:0,bh:`engineer (bunyi vokal) → <b>an</b> · nurse (bunyi konsonan) → <b>a</b>.`},
{b:0,t:'pg',sub:'Comparative',q:`<p>A car is ___ than a bicycle.</p>`,o:['faster','fast','fastest','more fast'],ans:0,bh:`Membandingkan 2 benda + than → <b>faster</b>.`},
{b:0,t:'pg',sub:'Superlative',q:`<p>Rina is the ___ student in our class. She always helps everyone.</p>`,o:['kindest','kinder','kind','most kind'],ans:0,bh:`"the … in our class" → superlative: kind → <b>kindest</b>.`},
{b:0,t:'pg',sub:'Irregular Comparison',q:`<p>This is the ___ movie I have ever seen. I love it!</p>`,o:['best','better','goodest','most good'],ans:0,bh:`good → better → <b>best</b>. "the … ever" → superlative.`},
{b:0,t:'pg',sub:'Comparative',q:`<p>Math is ___ than Art for me.</p>`,o:['more difficult','difficulter','most difficult','difficultest'],ans:0,bh:`difficult (3 suku kata) → <b>more difficult</b> than.`},
{b:0,t:'pg',sub:'Places',q:`<p>Mother wants to send a package to Grandma in Surabaya. She goes to the …</p>`,o:['post office','bakery','library','hospital'],ans:0,bh:`mengirim paket → <b>post office</b> (kantor pos).`},
{b:0,t:'pg',sub:'Directions',q:`<p>"Jalan terus, lalu belok kanan" in English is …</p>`,o:['Go straight, then turn right.','Go back, then turn left.','Turn left, then go straight.','Stop, then turn right.'],ans:0,bh:`jalan terus = <b>go straight</b>, belok kanan = <b>turn right</b>.`},
{b:0,t:'bs',label:['True','False'],sub:'Grammar Check',q:`<p>Decide True (correct) or False (incorrect)!</p>`,o:['She is going to buy a new bag.','A mouse is biger than a cat.','I will helps my mother tomorrow.'],ans:[true,false,false],bh:`(1) ✅ · (2) big → <b>bigger</b>, dan tikus lebih <b>kecil</b> dari kucing ❌ · (3) will + <b>help</b> (tanpa -s) ❌`},
{b:0,t:'pgk',sub:'Jobs & Workplaces',q:`<p>Choose all the correct pairs!</p>`,o:['pilot – airport','teacher – school','farmer – hospital'],ans:[0,1],bh:`pilot – airport ✅ · teacher – school ✅ · farmer bekerja di <b>farm</b>/rice field, bukan hospital ❌`},
/* ===== READING ===== */
{b:1,teks:'dream',t:'pg',sub:'Detail',q:`<p>What does Farhan want to be?</p>`,o:['An architect','A doctor','An artist','A math teacher'],ans:0,bh:`"I want to be an architect."`},
{b:1,teks:'dream',t:'pg',sub:'Detail',q:`<p>Why does Farhan study math hard?</p>`,o:['Because architects need math to design strong buildings','Because he wants to be a math teacher','Because math is easy','Because his teacher asked him'],ans:0,bh:`"… because architects need math to design strong buildings."`},
{b:1,teks:'dream',t:'bs',label:['True','False'],sub:'Future Plans',q:`<p>Decide True or False based on the text!</p>`,o:['Farhan is going to join a drawing club next year.','He will practice drawing every day.','He wants to design a mosque and a library.'],ans:[true,false,true],bh:`Drawing club next year ✅ · Ia berlatih <b>every weekend</b>, bukan setiap hari ❌ · mosque & library ✅`},
{b:1,teks:'dream',t:'pg',sub:'Vocabulary',q:`<p>"I hope my dream will <b>come true</b>." The phrase "come true" means …</p>`,o:['happen in real life','come back home','be forgotten','become a nightmare'],ans:0,bh:`come true = menjadi kenyataan (terwujud).`},
{b:1,teks:'map',t:'pg',sub:'Prepositions',q:`<p>What is between the Bakery and the Post Office?</p>`,o:['The Bank','The Library','The Hospital','The Bus Station'],ans:0,bh:`"The Bank is between the Bakery and the Post Office."`},
{b:1,teks:'map',t:'pg',sub:'Prepositions',q:`<p>The Hospital is ___ the Post Office.</p>`,o:['opposite','next to','behind','inside'],ans:0,bh:`"Hospital is opposite the Post Office." opposite = berseberangan.`},
{b:1,teks:'map',t:'pgk',sub:'Directions',q:`<p>You walk from the Bus Station along Jalan Merdeka. Choose all the correct statements!</p>`,o:['You will pass the Bakery before the Bank.','The Library is across from the Bakery.','The Post Office is the first building you see.'],ans:[0,1],bh:`Urutan di sisi bawah jalan: Bakery → Bank → Post Office, jadi Bakery dilewati lebih dulu ✅ · Library berseberangan (across from) dengan Bakery ✅ · Post Office adalah bangunan paling jauh ❌`},
{b:1,teks:'ann',t:'pg',sub:'Announcement',q:`<p>What is the announcement about?</p>`,o:['A Career Day at school','A cooking competition','A trip to the airport','A school holiday'],ans:0,bh:`"The school will hold a Career Day …"`},
{b:1,teks:'ann',t:'bs',label:['True','False'],sub:'Announcement',q:`<p>Decide True or False!</p>`,o:['A doctor, a pilot, and a chef will speak.','Students may eat snacks in the hall.','Students should prepare a question.'],ans:[true,false,true],bh:`Tiga pembicara ✅ · "must not bring snacks into the hall" ❌ · "prepare one question" ✅`},
{b:1,teks:'ann',t:'pg',sub:'Announcement',q:`<p>Who wrote the announcement?</p>`,o:['The Principal','A doctor','The grade 6 students','A chef'],ans:0,bh:`Nama di bagian akhir pengumuman: "The Principal" (kepala sekolah).`},
{b:1,teks:'cmp',t:'pg',sub:'Comparison',q:`<p>Which pet is the heaviest?</p>`,o:['The cat','The rabbit','The hamster','The rabbit and the cat'],ans:0,bh:`heaviest = paling berat → kucing (4 kg).`},
{b:1,teks:'cmp',t:'pgk',sub:'Comparison',q:`<p>Choose all the correct statements!</p>`,o:['The hamster is the cheapest pet.','The rabbit is older than the cat.','The rabbit is heavier than the hamster.'],ans:[0,2],bh:`Hamster termurah (Rp75.000) ✅ · Kelinci 1 tahun lebih <b>muda</b> dari kucing 3 tahun ❌ · Kelinci 2 kg > hamster 0,1 kg ✅`},
{b:1,teks:'cmp',t:'pg',sub:'Comparison',q:`<p>The cat is ___ than the rabbit.</p>`,o:['more expensive','cheaper','younger','lighter'],ans:0,bh:`Kucing Rp500.000 > kelinci Rp300.000 → <b>more expensive</b>. Kucing juga lebih tua dan lebih berat, jadi pilihan lain salah.`},
{b:1,teks:'inv',t:'pg',sub:'Invitation',q:`<p>Where will the farewell party be held?</p>`,o:['At Bougenville Restaurant','At school','At Nisa\'s house','At Jl. Merdeka'],ans:0,bh:`"Place: Bougenville Restaurant, Jl. Sudirman No. 5"`},
{b:1,teks:'inv',t:'pg',sub:'Invitation',q:`<p>What should the students bring?</p>`,o:['A small gift for gift exchange','Money for the restaurant','A notebook','Snacks to share'],ans:0,bh:`"Please bring a small gift (max Rp20.000) for gift exchange."`}
]};
