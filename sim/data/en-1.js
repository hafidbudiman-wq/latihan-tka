/* Simulasi ASAS Bahasa Inggris Kelas 6 – Semester 1 (soal orisinal) */
const PAKET={
id:'en-1',mapel:'Bahasa Inggris',judul:'Simulasi ASAS Bahasa Inggris Semester 1',ket:'Past tense, past activities & feelings, WH-questions, recount text',
waktu:60,acak:true,warna:['#0c8599','#3bc9db','#e3fafc'],
bagian:['Vocabulary & Grammar','Reading'],
teks:{
farm:`<h4>A Day at the Farm</h4>
<p>Last Saturday, my class went on a field trip to a dairy farm in Lembang. We arrived at nine o'clock in the morning. The weather was cool and fresh.</p>
<p>First, the farmer showed us how to feed the cows. Then, we tried to milk a cow. It was difficult, but it was fun! After that, we planted strawberry seeds in small pots. We took the pots home.</p>
<p>At noon, we ate lunch together under a big tree. We drank fresh milk from the farm. It was delicious. We went back to school at two o'clock. Everyone was tired but happy.</p>`,
diary:`<p class="ni"><b>Dear Diary,</b></p>
<p class="ni">Sunday, 12 October</p>
<p>Today was a bad day. In the morning, I lost my favorite pencil case. I looked for it everywhere, but I didn't find it. I was very sad.</p>
<p>In the afternoon, my brother found it under the sofa! I was so surprised. I thanked him and gave him a chocolate bar. In the evening, we watched a funny movie together. In the end, today was not so bad after all.</p>
<p class="ni">Rani</p>`,
kitten:`<h4>The Lost Kitten</h4>
<p>One rainy evening, Dimas heard a small sound outside his house. He opened the door and saw a tiny gray kitten. It was wet and shaking. Dimas felt sorry for it.</p>
<p>He brought the kitten inside and dried it with a towel. His mother gave it some warm milk. The next morning, Dimas put a notice on the wall near the mosque: "FOUND: a small gray kitten."</p>
<p>Two days later, a girl named Salsa came to his house. "That is my kitten, Mochi!" she said happily. Dimas was a little sad because he liked the kitten, but he was glad that Mochi was home again.</p>`,
dialog:`<p class="ni"><b>Tika</b>: Hi, Raka! You look happy today.<br><b>Raka</b>: Yes! I went to the bookstore yesterday and bought a new comic.<br><b>Tika</b>: Really? What comic did you buy?<br><b>Raka</b>: A science comic about the solar system.<br><b>Tika</b>: Wow, can I borrow it after you finish reading it?<br><b>Raka</b>: Sure!</p>`
},
soal:[
/* ===== VOCABULARY & GRAMMAR ===== */
{b:0,t:'pg',sub:'Simple Past',q:`<p>My mother ___ a delicious cake last night.</p>`,o:['made','make','makes','making'],ans:0,bh:`<i>Last night</i> = masa lalu. make → <b>made</b> (irregular).`},
{b:0,t:'pg',sub:'Was / Were',q:`<p>I ___ sick yesterday, so I stayed at home.</p>`,o:['was','were','am','did'],ans:0,bh:`Subjek I + lampau → <b>was</b>.`},
{b:0,t:'pg',sub:'Was / Were',q:`<p>Andi and Beni ___ in the library this morning.</p>`,o:['were','was','is','did'],ans:0,bh:`Andi and Beni = mereka (jamak) → <b>were</b>.`},
{b:0,t:'pg',sub:'Irregular Verbs',q:`<p>The past form of <b>buy</b> is …</p>`,o:['bought','buyed','brought','buys'],ans:0,bh:`buy – <b>bought</b>. (brought adalah bentuk lampau dari <i>bring</i>.)`},
{b:0,t:'pg',sub:'Negative Sentence',q:`<p>We ___ watch TV last night because there was a blackout.</p>`,o:["didn't","wasn't","don't","weren't"],ans:0,bh:`Negatif simple past dengan kata kerja (watch) → <b>didn't</b> + verb 1.`},
{b:0,t:'pg',sub:'Question',q:`<p>___ Sari go to the party last Saturday?</p>`,o:['Did','Was','Does','Were'],ans:0,bh:`Pertanyaan dengan kata kerja <i>go</i> di masa lalu → <b>Did</b> + S + verb 1.`},
{b:0,t:'pg',sub:'WH-Question',q:`<p>A: ___ did you meet at the mall?<br>B: I met my English teacher.</p>`,o:['Who','Where','When','What'],ans:0,bh:`Jawabannya orang (my English teacher) → <b>Who</b>.`},
{b:0,t:'pg',sub:'WH-Question',q:`<p>A: ___ did your family go to Bali?<br>B: Last December.</p>`,o:['When','Where','Who','Why'],ans:0,bh:`Jawabannya waktu (last December) → <b>When</b>.`},
{b:0,t:'pg',sub:'Feelings',q:`<p>Tono's bicycle was stolen. He felt very ___.</p>`,o:['sad','happy','proud','excited'],ans:0,bh:`Sepeda dicuri → perasaan <b>sad</b> (sedih).`},
{b:0,t:'pg',sub:'Feelings',q:`<p>Lisa saw a big snake in the garden. She screamed and ran away. She was ___.</p>`,o:['scared','bored','proud','sleepy'],ans:0,bh:`Melihat ular besar lalu menjerit dan lari → <b>scared</b> (takut).`},
{b:0,t:'bs',label:['True','False'],sub:'Grammar Check',q:`<p>Decide whether each sentence is <b>True</b> (correct) or <b>False</b> (incorrect)!</p>`,
o:['She studied hard for the test last week.','They was at the beach yesterday.',"He didn't ate his breakfast."],ans:[true,false,false],
bh:`(1) studied ✅<br>(2) They → <b>were</b> ❌<br>(3) didn't + <b>eat</b> (verb 1), bukan ate ❌`},
{b:0,t:'pgk',sub:'Regular Verbs',q:`<p>Choose all the correct past forms!</p>`,o:['cry → cried','stop → stopped','plan → planed'],ans:[0,1],bh:`cry → cried ✅ (y → ied) · stop → stopped ✅ (p digandakan) · plan → <b>planned</b> (n digandakan) ❌`},
{b:0,t:'pg',sub:'Arrange Words',q:`<p>Arrange the words: <b>went – yesterday – to – the – I – market</b></p>`,o:['I went to the market yesterday.','Yesterday I to the market went.','I to the market went yesterday.','The market I went to yesterday.'],ans:0,bh:`Pola: Subject (I) + Verb (went) + Tempat (to the market) + Waktu (yesterday).`},
{b:0,t:'pg',sub:'Time Signal',q:`<p>Which word shows the <b>past</b>?</p>`,o:['two days ago','tomorrow','next week','every day'],ans:0,bh:`<i>ago</i> = yang lalu. Two days ago = dua hari yang lalu.`},
{b:0,t:'pg',sub:'Holiday Activities',q:`<p>🏔️ Last holiday, we ___ a mountain. It was tiring but beautiful.</p>`,o:['climbed','climb','climbs','climbing'],ans:0,bh:`Last holiday → lampau → climb + ed = <b>climbed</b>.`},
/* ===== READING ===== */
{b:1,teks:'farm',t:'pg',sub:'Detail',q:`<p>Where did the class go?</p>`,o:['To a dairy farm in Lembang','To a strawberry shop','To a zoo','To a school in Lembang'],ans:0,bh:`Kalimat pertama: "… a field trip to a dairy farm in Lembang."`},
{b:1,teks:'farm',t:'pg',sub:'Sequence',q:`<p>What did the students do after they tried to milk a cow?</p>`,o:['They planted strawberry seeds.','They fed the cows.','They ate lunch.','They went back to school.'],ans:0,bh:`"Then, we tried to milk a cow … <b>After that</b>, we planted strawberry seeds."`},
{b:1,teks:'farm',t:'bs',label:['True','False'],sub:'Detail',q:`<p>Decide True or False based on the text!</p>`,o:['The weather was hot.','The students took the pots home.','They drank fresh milk at lunch.'],ans:[false,true,true],bh:`The weather was <b>cool and fresh</b> ❌ · took the pots home ✅ · drank fresh milk ✅`},
{b:1,teks:'farm',t:'pg',sub:'Vocabulary',q:`<p>"It was <b>delicious</b>." The word "delicious" means …</p>`,o:['very tasty','very cold','very expensive','very bad'],ans:0,bh:`delicious = lezat/enak (very tasty).`},
{b:1,teks:'farm',t:'pg',sub:'Main Idea',q:`<p>What is the text mainly about?</p>`,o:["The students' fun field trip to a farm",'How to grow strawberries','The life of a farmer','A cow that gives milk'],ans:0,bh:`Teks recount ini menceritakan pengalaman karya wisata ke peternakan dari awal sampai akhir.`},
{b:1,teks:'diary',t:'pg',sub:'Detail',q:`<p>Where did Rani's brother find the pencil case?</p>`,o:['Under the sofa','In the kitchen','In her bag','At school'],ans:0,bh:`"In the afternoon, my brother found it <b>under the sofa</b>!"`},
{b:1,teks:'diary',t:'pgk',sub:'Feelings',q:`<p>Choose all of Rani's feelings that are mentioned in the diary!</p>`,o:['sad','surprised','angry'],ans:[0,1],bh:`"I was very sad" ✅ · "I was so surprised" ✅ · angry tidak disebut ❌`},
{b:1,teks:'diary',t:'pg',sub:'Inference',q:`<p>Why did Rani give her brother a chocolate bar?</p>`,o:['To thank him for finding her pencil case','Because it was his birthday','Because he was sad','To ask him to watch a movie'],ans:0,bh:`"I thanked him and gave him a chocolate bar" → sebagai ucapan terima kasih karena menemukan kotak pensilnya.`},
{b:1,teks:'diary',t:'pg',sub:'Main Idea',q:`<p>"In the end, today was not so bad after all." This means …</p>`,o:['The day became better in the end.','The whole day was terrible.','Rani lost her pencil case again.','Rani did not like the movie.'],ans:0,bh:`Hari yang awalnya buruk berakhir baik (kotak pensil ketemu, nonton film lucu bersama).`},
{b:1,teks:'kitten',t:'pg',sub:'Detail',q:`<p>What color was the kitten?</p>`,o:['Gray','White','Black','Orange'],ans:0,bh:`"… saw a tiny <b>gray</b> kitten."`},
{b:1,teks:'kitten',t:'pg',sub:'Sequence',q:`<p>What did Dimas do the next morning?</p>`,o:['He put a notice near the mosque.','He gave the kitten to his friend.','He dried the kitten with a towel.','He bought a new kitten.'],ans:0,bh:`"The next morning, Dimas put a notice on the wall near the mosque." Mengeringkan kucing dilakukan pada malam sebelumnya.`},
{b:1,teks:'kitten',t:'bs',label:['True','False'],sub:'Detail & Inference',q:`<p>Decide True or False!</p>`,o:["The kitten's name was Mochi.",'Salsa came to Dimas\'s house the next day.','Dimas was kind to the kitten.'],ans:[true,false,true],bh:`Nama kucingnya Mochi ✅ · Salsa datang <b>two days later</b>, bukan keesokan harinya ❌ · Dimas merawat kucing → baik hati ✅`},
{b:1,teks:'kitten',t:'pg',sub:'Feelings',q:`<p>How did Dimas feel at the end of the story?</p>`,o:['A little sad but glad','Very angry','Scared','Bored'],ans:0,bh:`"Dimas was a little sad … but he was glad that Mochi was home again."`},
{b:1,teks:'dialog',t:'pg',sub:'Dialogue',q:`<p>What did Raka buy yesterday?</p>`,o:['A science comic','A novel','A dictionary','A pencil case'],ans:0,bh:`"A science comic about the solar system."`},
{b:1,teks:'dialog',t:'pg',sub:'Dialogue',q:`<p>"Can I borrow it after you finish reading it?" Tika wants to …</p>`,o:['read Raka\'s comic later','buy a new comic','go to the bookstore now','give Raka a comic'],ans:0,bh:`borrow = meminjam. Tika ingin meminjam komik Raka setelah Raka selesai membacanya.`}
]};
