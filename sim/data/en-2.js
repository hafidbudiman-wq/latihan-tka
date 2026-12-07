/* Simulasi ASAS Bahasa Inggris Kelas 6 – Semester 2 (soal orisinal)
   Materi mengikuti Super Minds 6 (2nd ed.): Unit 5–9. */
const PAKET={
id:'en-2',mapel:'Bahasa Inggris',judul:'Simulasi ASAS Bahasa Inggris Semester 2',ket:'Super Minds 6 · Unit 5–9 · ever/never, present perfect vs past, too many/not enough, gerunds, reported speech, question tags, might, 2nd conditional',
waktu:80,acak:true,warna:['#5f3dc4','#9775fa','#f3f0ff'],
bagian:['Vocabulary & Grammar','Reading'],
teks:{
london:`<h4>My First Trip to London</h4>
<p>Have you ever been to London? I went there last December with my parents. It was very cold! On the first day, we rode a red double-decker bus and saw Big Ben. Then we visited a huge bookshop. I bought two comics there.</p>
<p>I have never seen so many shops in one street! My mum said that she wanted to visit the market the next day. We also ate fish and chips. I think London is a great city, and I would love to go back one day.</p>
<p class="ni">— Kirana</p>`,
invent:`<h4>Nadia's Plant Robot</h4>
<p>Nadia loves inventing things. Last month, she made a small robot that waters plants. She used a few old toy wheels, a plastic bottle and a tiny motor.</p>
<p>At first, the robot didn't work well. It gave the plants too much water, and the soil became very wet. Nadia didn't give up. She changed the motor and tested it again. Now the robot gives each plant just the right amount of water.</p>
<p>"Making mistakes is part of inventing," said Nadia. "If I had more time, I would make a robot that picks fruit!"</p>`,
arctic:`<h4>Life in the Arctic</h4>
<p>The Arctic is one of the coldest places on Earth. In winter, the sea is frozen and the sun doesn't rise for many weeks. Polar bears live there. They have thick fur and a layer of fat that keeps them warm. They hunt seals on the ice.</p>
<p>Today, the Arctic is getting warmer. Scientists say that the summer ice might disappear in the future. If there were no ice, polar bears would find it very hard to catch food. That's why we need to look after our planet.</p>`,
moon:`<h4>The First Steps on the Moon</h4>
<p>On 20 July 1969, the spacecraft Apollo 11 landed on the Moon. Neil Armstrong was the first person to walk on it. A few minutes later, Buzz Aldrin joined him. The two astronauts spent about two and a half hours walking on the surface. They collected rocks and took a lot of photos.</p>
<p>There is no wind or rain on the Moon, so their footprints are probably still there today. Since then, only twelve people have walked on the Moon. Have you ever dreamed of travelling into space?</p>`
},
soal:[
{b:0,t:'pg',sub:'Vocabulary: Shops',q:`<p>Mum is ill. Let's go to the ___ to buy some medicine.</p>`,o:['chemist\'s','butcher\'s','bakery','toy shop'],ans:0,bh:`chemist's = apotek.`},
{b:0,t:'pg',sub:'ever / never',q:`<p>"Have you ___ eaten durian?" "Yes, I have. It was delicious!"</p>`,o:['ever','never','yet','since'],ans:0,bh:`Tanya pengalaman → Have you ever …?`},
{b:0,t:'pg',sub:'Present perfect vs past simple',q:`<p>We ___ to the zoo two weeks ago.</p>`,o:['went','have gone','have been','go'],ans:0,bh:`"two weeks ago" → past simple.`},
{b:0,t:'bs',sub:'Present perfect vs past simple',q:`<p>Tentukan Benar atau Salah!</p>`,o:['I have never flown in a helicopter.','She has visited Bali last year.','Did you see the new film yesterday?'],ans:[true,false,true],bh:`"last year" → harus visited (past simple) ❌.`},
{b:0,t:'pg',sub:'Vocabulary: Tools',q:`<p>You need a ___ to cut wood into two pieces.</p>`,o:['saw','hammer','screwdriver','nail'],ans:0,bh:`saw = gergaji.`},
{b:0,t:'pg',sub:'too many / not enough',q:`<p>There are ___ people on this bus. I can't move!</p>`,o:['too many','too much','not enough','a little'],ans:0,bh:`people terhitung + berlebihan → too many.`},
{b:0,t:'pg',sub:'Can you tell me …?',q:`<p>Can you tell me what this button ___?</p>`,o:['does','do does','is do','did does'],ans:0,bh:`Pertanyaan tidak langsung: what + this button + does.`},
{b:0,t:'pg',sub:'Vocabulary: Moon landing',q:`<p>The rocket ___ at 9 a.m. and flew up into the sky.</p>`,o:['launched','landed','orbited','floated'],ans:0,bh:`launch = meluncur (berangkat naik ke langit).`},
{b:0,t:'pg',sub:'Gerunds',q:`<p>My little brother enjoys ___ stories about space.</p>`,o:['reading','read','to reading','reads'],ans:0,bh:`enjoy + V-ing.`},
{b:0,t:'pg',sub:'Reported speech',q:`<p>"I am an engineer," said Alex. → Alex said that he ___ an engineer.</p>`,o:['was','is','am','were'],ans:0,bh:`am → was; I → he.`},
{b:0,t:'pg',sub:'Vocabulary: Arctic',q:`<p>A ___ is a house made of blocks of snow.</p>`,o:['igloo','sledge','husky','iceberg'],ans:0,bh:`igloo = rumah salju.`},
{b:0,t:'pg',sub:'Question tags',q:`<p>The seals are sleeping on the ice, ___?</p>`,o:['aren\'t they','are they','isn\'t it','don\'t they'],ans:0,bh:`Positif (are) → tag negatif: aren't they.`},
{b:0,t:'pg',sub:'may / might',q:`<p>I'm not sure, but we ___ see a polar bear today.</p>`,o:['might','must','did','have'],ans:0,bh:`Tidak pasti → might + V1.`},
{b:0,t:'pg',sub:'Vocabulary: Natural features',q:`<p>Water falls from the top of a cliff. It is a ___.</p>`,o:['waterfall','valley','swamp','desert'],ans:0,bh:`waterfall = air terjun.`},
{b:0,t:'pg',sub:'2nd conditional',q:`<p>If I ___ a time machine, I would visit the Jurassic Age.</p>`,o:['had','have','will have','has'],ans:0,bh:`If + past simple (had), would + V1.`},
{b:0,t:'pg',sub:'2nd conditional questions',q:`<p>What would you do if you ___ a dinosaur in your garden?</p>`,o:['saw','see','will see','seen'],ans:0,bh:`Bagian if dalam 2nd conditional → V2 (saw).`},
{b:0,t:'bs',sub:'Question tags',q:`<p>Tentukan Benar atau Salah!</p>`,o:['It isn\'t very cold today, is it?','You were at the museum, weren\'t you?','The film was boring, was it?'],ans:[true,true,false],bh:`Positif (was) → tag negatif: wasn't it ❌.`},
{b:0,t:'pg',sub:'Vocabulary: Shops',q:`<p>Dad bought a newspaper and a comic at the ___.</p>`,o:['newsagent\'s','butcher\'s','chemist\'s','baker\'s'],ans:0,bh:`newsagent's = toko koran/majalah.`},
{b:0,t:'bs',sub:'ever / never',q:`<p>Tentukan Benar atau Salah!</p>`,o:['Have you ever seen a shooting star?','I have never ate sushi.','She has never been to Japan.'],ans:[true,false,true],bh:`have never + V3 → eaten, bukan ate ❌.`},
{b:0,t:'pgk',sub:'Gerunds',q:`<p>Which sentences are correct? <b>Pilih dua jawaban!</b></p>`,o:['Swimming is good for your health.','My brother is good at drawing.','I am interested in learn Japanese.','They finished to paint the fence.'],ans:[0,1],bh:`Gerund sebagai subjek ✅ dan setelah preposisi "at" ✅. "in learn" ❌ → in learning. "finished to paint" ❌ → finished painting.`},
{b:0,t:'pg',sub:'too much / not enough',q:`<p>This room is too dark. There isn't ___ light to read.</p>`,o:['enough','too many','too much','many'],ans:0,bh:`not enough = tidak cukup (isn't enough light).`},
{b:0,t:'pg',sub:'Question tags',q:`<p>You have finished your homework, ___?</p>`,o:['haven\'t you','have you','didn\'t you','don\'t you'],ans:0,bh:`Positif dengan "have" → tag negatif: haven't you.`},
{b:1,teks:'london',t:'pg',sub:'Detail',q:`<p>When did Kirana go to London?</p>`,o:['Last December','Next December','Last summer','She has never been there'],ans:0,bh:`"I went there last December."`},
{b:1,teks:'london',t:'pg',sub:'Detail',q:`<p>Where did Kirana buy two comics?</p>`,o:['At a bookshop','At the market','On the bus','At Big Ben'],ans:0,bh:`"We visited a huge bookshop. I bought two comics there."`},
{b:1,teks:'london',t:'pg',sub:'Reported speech',q:`<p>"I want to visit the market tomorrow," said Mum. How is it written in the text?</p>`,o:['My mum said that she wanted to visit the market the next day.','My mum said that I want to visit the market tomorrow.','My mum says she wants the market.','My mum said that she will visit the market tomorrow.'],ans:0,bh:`want → wanted, I → she, tomorrow → the next day.`},
{b:1,teks:'london',t:'bs',sub:'True / False',q:`<p>Tentukan Benar atau Salah sesuai teks!</p>`,o:['Kirana rode a double-decker bus.','The weather was warm in London.','Kirana would like to go to London again.'],ans:[true,false,true],bh:`"It was very cold!" ❌. Pernyataan 1 dan 3 sesuai ✅✅.`},
{b:1,teks:'invent',t:'pg',sub:'Detail',q:`<p>What does Nadia's robot do?</p>`,o:['It waters plants.','It picks fruit.','It cleans the floor.','It cooks food.'],ans:0,bh:`"She made a small robot that waters plants." Robot pemetik buah baru angan-angan.`},
{b:1,teks:'invent',t:'pg',sub:'Problem',q:`<p>What was the problem at first?</p>`,o:['The robot gave the plants too much water.','The robot gave the plants not enough water.','The robot had too many wheels.','Nadia lost the motor.'],ans:0,bh:`"It gave the plants too much water, and the soil became very wet."`},
{b:1,teks:'invent',t:'pgk',sub:'Detail',q:`<p>What did Nadia use to make the robot? <b>Pilih dua jawaban!</b></p>`,o:['old toy wheels','a plastic bottle','a hammer','a telescope'],ans:[0,1],bh:`"She used a few old toy wheels, a plastic bottle and a tiny motor."`},
{b:1,teks:'invent',t:'pg',sub:'Value',q:`<p>What can we learn from Nadia?</p>`,o:['Don\'t give up when you make a mistake.','Never try new things.','Robots are always perfect.','Plants don\'t need water.'],ans:0,bh:`"Nadia didn't give up … Making mistakes is part of inventing."`},
{b:1,teks:'arctic',t:'pg',sub:'Detail',q:`<p>What keeps polar bears warm?</p>`,o:['Thick fur and a layer of fat','The sun','Igloos','Warm sea water'],ans:0,bh:`"They have thick fur and a layer of fat that keeps them warm."`},
{b:1,teks:'arctic',t:'pg',sub:'Detail',q:`<p>What do polar bears hunt on the ice?</p>`,o:['Seals','Huskies','Fish in rivers','Penguins'],ans:0,bh:`"They hunt seals on the ice."`},
{b:1,teks:'arctic',t:'pg',sub:'Inference',q:`<p>"Scientists say that the summer ice <u>might</u> disappear." This means the ice …</p>`,o:['possibly will disappear','has already disappeared','will never disappear','is getting thicker'],ans:0,bh:`might = mungkin (belum pasti).`},
{b:1,teks:'arctic',t:'pg',sub:'Cause and effect',q:`<p>According to the text, what would happen if there were no ice?</p>`,o:['Polar bears would find it hard to catch food.','Polar bears would catch more seals.','The Arctic would become colder.','The sun would never rise.'],ans:0,bh:`"If there were no ice, polar bears would find it very hard to catch food."`},
{b:1,teks:'arctic',t:'pg',sub:'Main idea',q:`<p>What is the main message of the last paragraph?</p>`,o:['We need to look after our planet.','Polar bears like warm weather.','Seals live in the desert.','Ice is not important.'],ans:0,bh:`Paragraf terakhir ditutup dengan "we need to look after our planet."`},
{b:1,teks:'moon',t:'pg',sub:'Detail',q:`<p>Who was the first person to walk on the Moon?</p>`,o:['Neil Armstrong','Buzz Aldrin','Apollo 11','Nobody'],ans:0,bh:`"Neil Armstrong was the first person to walk on it." Apollo 11 adalah nama pesawatnya.`},
{b:1,teks:'moon',t:'pg',sub:'Inference',q:`<p>From the text, we know that Buzz Aldrin was …</p>`,o:['the second person to walk on the Moon','the first person to walk on the Moon','the pilot who stayed on Earth','a scientist who never went to space'],ans:0,bh:`"A few minutes later, Buzz Aldrin joined him" → ia orang kedua yang berjalan di Bulan.`},
{b:1,teks:'moon',t:'pgk',sub:'Detail',q:`<p>What did the astronauts do on the Moon? <b>Pilih dua jawaban!</b></p>`,o:['They collected rocks.','They took a lot of photos.','They planted a tree.','They swam in a lake.'],ans:[0,1],bh:`"They collected rocks and took a lot of photos."`},
{b:1,teks:'moon',t:'pg',sub:'Reason',q:`<p>Why are the footprints probably still on the Moon today?</p>`,o:['Because there is no wind or rain on the Moon.','Because the astronauts went back to clean them.','Because the Moon is very hot.','Because many people walk there every year.'],ans:0,bh:`"There is no wind or rain on the Moon, so their footprints are probably still there today."`},
{b:1,teks:'moon',t:'bs',sub:'True / False',q:`<p>Tentukan Benar atau Salah sesuai teks!</p>`,o:['Apollo 11 landed on the Moon in 1969.','The astronauts walked on the Moon for two days.','Only twelve people have ever walked on the Moon.'],ans:[true,false,true],bh:`Mereka berjalan sekitar dua setengah jam, bukan dua hari ❌. Pernyataan 1 dan 3 sesuai ✅✅.`}
]};
