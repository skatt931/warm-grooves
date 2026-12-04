const robot = {
 uk: {
  label: 'Вкладка з конверта · 1977', title: 'Голос машини', open: 'Розгорнути буклет',
  look: '01 / Роздивись конверт',
  coverStory: 'Спочатку на обкладинці бачиш людей на ескалаторах аеропорту Шарль-де-Голль. Потім помічаєш голову машини, що накладається на цю буденну сцену. Задум Еріка Вулфсона й дизайн Hipgnosis працюють саме на цьому контрасті: майбутнє вже тут, але не всі його помітили.',
  studio: '02 / Зазирни за лаштунки',
  aside: 'Спочатку задум відштовхувався від книжки Азімова, але права на неї вже були продані. Замість прямої адаптації вийшла ширша історія про людей і машини. І не всі її зерна були фантастичними: за спогадом Парсонса, Пол Маккартні відповів йому «Some other time, Alan», коли той попросив прочитати рядок для попереднього альбому. Вулфсон почув у цій фразі майбутню пісню.',
  story: 'Уяви, що студія Abbey Road сама стала інструментом. У «The Voice» Алан Парсонс пропускає голос крізь вокодер. Це не просто футуристичний ефект: серед звичайних голосів раптом з’являється ще один, і йому наче не треба дихати.',
  cue: '03 / Постав голку', listen: 'Постав «The Voice» і почуй, як людська фраза переходить у рівний, металевий тембр. Далі на тій самій стороні хор у «Total Eclipse» звучить уже майже як сигнал тривоги.',
  artwork: 'Оформлення конверта: задум Еріка Вулфсона, дизайн Hipgnosis.', source: 'Історія та кредити альбому', track: 'Слухати «The Voice»'
 },
 en: {
  label: 'From inside the sleeve · 1977', title: 'The voice of the machine', open: 'Unfold the booklet',
  look: '01 / Look at the sleeve',
  coverStory: 'First you see people on the escalators at Paris Charles de Gaulle Airport. Then you spot the head of a machine superimposed on the ordinary scene. Eric Woolfson’s concept and Hipgnosis’s design work because of that contrast: the future is already here, but not everybody has noticed.',
  studio: '02 / Go behind the sessions',
  aside: 'The starting point was Asimov’s book, but its rights had already been sold. What began as an adaptation became a wider story about humans and machines. Not every idea was science fiction. Parsons recalls asking Paul McCartney to read a line for their previous album. McCartney’s reply, “Some other time, Alan”, gave Woolfson the idea for a song.',
  story: 'Imagine Abbey Road as an instrument in its own right. On “The Voice”, Alan Parsons runs a voice through a vocoder. It is not just a futuristic effect: suddenly there is another voice in the room, and it sounds as if it never has to breathe.',
  cue: '03 / Drop the needle', listen: 'Play “The Voice” and listen for the shift from a human phrase to a level, metallic tone. Later on the same side, the choir in “Total Eclipse” sounds almost like an alarm.',
  artwork: 'Sleeve concept by Eric Woolfson; design by Hipgnosis.', source: 'Album story and credits', track: 'Listen to “The Voice”'
 }
};

const local = (uk,en) => ({uk,en});
const book = (definition) => definition;
const media = (kind,url, title,context) => ({kind,url,title,context});
const visual = (galleryIndex,description,credit) => ({galleryIndex,description,credit});
const source = (url,label) => ({url,label});

export const dossiers = {
 773190: book({
  albumKey:'alan-parsons-i-robot-1977',
  title:local(robot.uk.title,robot.en.title),
  hook:local('Вокодер дає машині голос. На стороні B можна почути, як він сперечається з людським.','A vocoder gives the machine a voice. On side B, listen to it answer the human one.'),
  year:1977,
  visual:visual(0,local(robot.uk.coverStory,robot.en.coverStory),local(robot.uk.artwork,robot.en.artwork)),
  story:local([robot.uk.aside,robot.uk.story],[robot.en.aside,robot.en.story]),
  cue:{position:'B1',track:'The Voice',note:local(robot.uk.listen,robot.en.listen)},
  media:media('studio-audio','https://www.youtube.com/watch?v=c5KAKo9tN5M',local('Слухати «The Voice»','Listen to “The Voice”'),local('Arista / Legacy · Abbey Road, Лондон · студійний запис 1976–77, не концерт.','Arista / Legacy · Abbey Road, London · studio recording, 1976–77, not a concert.')),
  sources:[source('https://www.the-alan-parsons-project.com/i-robot',local('Історія та кредити альбому','Album story and credits')),source('https://deutsches-schallplattenmuseum.de/stories/i-robot',local('Музей платівок: фото обкладинки','Record museum: the cover photograph'))]
 }),
 5581620: book({
  albumKey:'glenn-miller-pure-gold',
  title:local('Свінг у дорозі','Swing in transit'),
  hook:local('На звороті чехословацького Opus є підказка: знайди A5 і з радіо потрапиш просто в кіно.','The back of the Czechoslovak Opus sleeve holds a clue: find A5 and go from radio to the movies.'),
  year:1982,
  visual:visual(1,local('Зворот цього видання словацькою розповідає про оркестр, а колонки A і B прямо підказують, де опустити голку. Поряд із A5 є окремий вокальний кредит: це не просто інструментал, як можна спершу подумати з назви збірки.','The back of this edition tells the band’s story in Slovak, with A and B columns that tell you exactly where to drop the needle. The separate vocal credit at A5 is a clue: this isn’t just an instrumental collection.'),
   local('Зворот конверта Opus / RCA, 1982 · фото видання Discogs #5581620.','Opus / RCA back sleeve, 1982 · pressing photograph, Discogs #5581620.')),
  story:local(['«Chattanooga Choo Choo» написали для фільму Sun Valley Serenade 1941 року. Архів Університету Колорадо зберіг не лише матеріали про зйомки, а й кінозапис, зокрема музику під номер Ніколасів і Дороті Дендридж. На екрані оркестр уже не просто звучить: він веде сцену.','Чехословацька збірка вийшла значно пізніше. Запис із фільму в архіві дає контекст пісні, а не підміняє собою версію з цієї платівки.'],['“Chattanooga Choo Choo” was written for the 1941 film Sun Valley Serenade. The University of Colorado archive preserves both production material and a film recording that includes the music under the Nicholas Brothers and Dorothy Dandridge routine. Here the band is not just heard: it drives the scene.','This Czechoslovak compilation came much later. The film recording explains the song’s context; it is not presented as the version on this pressing.']),
  cue:{position:'A5',track:'Chattanooga Choo Choo',note:local('Послухай, як репліки вокалу й відповіді оркестру змінюють відчуття руху. Потім відкрий кіноматеріал і порівняй інше призначення того самого пульсу.','Listen for how the vocal exchanges and the band’s replies create a sense of motion; then follow the film material and compare what the same pulse does for a different scene.')},
  media:media('archive','https://www.colorado.edu/amrc/glenn-miller-collections/gmc-studies/sun-valley-serenade',local('Відкрити архів Sun Valley Serenade','Explore the Sun Valley Serenade archive'),local('Glenn Miller Collections, CU Boulder · 20th Century-Fox, 1941 · матеріали фільму й окремий кінозапис.','Glenn Miller Collections, CU Boulder · 20th Century-Fox, 1941 · film material and a separate film recording.')),
  sources:[source('https://www.discogs.com/release/5581620',local('Дані пресингу Opus','Opus pressing notes'))]
 }),
 943336: book({
  albumKey:'glenn-miller-camden-original-recordings',
  title:local('Почни зі звороту','Start on the back'),
  hook:local('На цьому конверті дрібним шрифтом надруковані дати записів. Знайди «Elmer’s Tune» й почуй, навіщо тут вокальний ансамбль.','The session dates are in the small print. Find “Elmer’s Tune” and listen for what the vocal group adds.'),
  year:1969,
  visual:visual(1,local('Під великим заголовком на білій зворотній стороні є дві колонки нотаток, не просто перелік треків. Колонка Side 2 починається «Elmer’s Tune» і датою 11 серпня 1941 року, хоча саме видання Camden датоване 1969-м.','The back places two columns of notes under its large headline, not just a tracklist. The Side 2 column starts with “Elmer’s Tune” and the date August 11, 1941, although this Camden issue is dated 1969.'),
   local('Зворот конверта RCA Camden CDS 1004 · фото видання Discogs #943336.','RCA Camden CDS 1004 back sleeve · pressing photograph, Discogs #943336.')),
  story:local(['«Elmer’s Tune» відкриває другу сторону цього видання. На записі оркестру можна почути Рея Еберлі та The Modernaires. З вокалом мелодія стає не лише тим, що наспівують духові: відповідь групи змінює її ритм і акценти.','Це інша добірка, ніж Opus Pure Gold, навіть якщо обидві починаються з «Sunrise Serenade». На цій платівці немає «Chattanooga Choo Choo».'],['“Elmer’s Tune” opens the second side of this pressing. Ray Eberle and The Modernaires sing with the band on the recording. The melody is no longer something only the horns carry: the group’s response changes its rhythm and emphasis.','This is a different compilation from Opus Pure Gold, even though both open with “Sunrise Serenade”. “Chattanooga Choo Choo” is not on this pressing.']),
  cue:{position:'B1',track:'Elmer’s Tune',note:local('Спочатку послухай, як оркестр готує вхід вокалу. Коли чути Еберлі й ансамбль, зверни увагу, де відповідає група і де її підміняють інструменти.','Hear how the orchestra sets up the vocal entrance. Once Eberle and the ensemble appear, notice where the singers answer and where the instruments take over.')},
  media:media('studio-audio','https://www.youtube.com/watch?v=XsAEFCeC8Ac',local('Слухати «Elmer’s Tune»','Listen to “Elmer’s Tune”'),local('RCA Victor · студійний запис 1941 року, Нью-Йорк · цифровий ремастер 1994 року, не оцифрування цього LP.','RCA Victor · 1941 studio recording, New York · 1994 digital remaster, not a rip of this LP.')),
  sources:[source('https://www.discogs.com/release/943336',local('Дані пресингу RCA Camden','RCA Camden pressing notes'))]
 }),
 1880076: book({
  albumKey:'billie-holiday-in-memoriam-supraphon-1977',
  title:local('Між голосом і тишею','Between voice and silence'),
  hook:local('На чехословацькому конверті Blue Moon стає Modrý měsíc. На самій платівці Голідей залишає інструментам місце відповісти.','On the Czechoslovak sleeve, “Blue Moon” becomes “Modrý měsíc”. On the record, Holiday leaves space for the band to answer.'),
  year:1977,
  visual:visual(1,local('Збільш зворот конверта: під портретом англійські назви мають чеські відповідники. «Blue Moon» тут «Modrý měsíc», а «Solitude» — «Samota». У правому верхньому куті видно дві марки, Polydor і Supraphon, та позначку MONO.','Zoom in below the portrait: the English song titles have Czech counterparts. “Blue Moon” becomes “Modrý měsíc” and “Solitude” becomes “Samota”. In the top right are both Polydor and Supraphon marks and the MONO designation.'),
   local('Зворот конверта Supraphon / Polydor 0 15 2115, 1977 · фото видання Discogs #1880076.','Back sleeve of Supraphon / Polydor 0 15 2115, 1977 · pressing photograph, Discogs #1880076.')),
  story:local([
   'Це чехословацьке видання програми «Solitude», але його назва розставляє інші акценти: In Memoriam Billie Holiday. Рік на картці позначає випуск платівки, а не сесію. «Blue Moon» записали 1952 року з продюсером Норманом Ґранцом.',
   'Невеликий склад тут важливий. Оскар Пітерсон грає на фортепіано, Барні Кессел на гітарі, Рей Браун на контрабасі; у кредитах також є труба Чарлі Шейверса й тенор-саксофон Фліпа Філліпса. Вокал не мусить перекривати оркестр: інструменти можуть підхоплювати паузи.'
  ],[
   'This Czechoslovak pressing carries the Solitude programme under a different title: In Memoriam Billie Holiday. The date on the record card is the date of the edition, not the session. “Blue Moon” was recorded in 1952 with producer Norman Granz.',
   'The small ensemble matters here. Oscar Peterson is on piano, Barney Kessel on guitar and Ray Brown on bass; the credits also list Charlie Shavers on trumpet and Flip Phillips on tenor saxophone. Holiday does not have to sing over a big band: the other players have room to answer her.'
  ]),
  cue:{position:'A2',track:'Blue Moon',note:local('Спочатку слухай тихий, рівний пульс під голосом. Потім зверни увагу, як Голідей розтягує кінці фраз, лишаючи простір для коротких відповідей інструментів. Переверни платівку на B2 «Solitude»: там паузи звучать інакше.','First follow the steady pulse beneath the voice. Then notice Holiday stretching the ends of phrases and leaving little spaces for the instruments to answer. Flip to B2, “Solitude”, for a different use of silence.')},
  media:media('studio-audio','https://www.youtube.com/watch?v=yG1GtuC6r8M',local('Слухати «Blue Moon» у виданні Verve','Listen to “Blue Moon” from Verve'),local('Verve / Universal · студійний запис, Лос-Анджелес, 1952 · цифрове видання, не оцифрування цього LP.','Verve / Universal · Los Angeles studio recording, 1952 · digital edition, not a transfer of this LP.')),
  sources:[source('https://www.discogs.com/release/1880076-Billie-Holiday-In-Memoriam-Billie-Holiday',local('Це чехословацьке видання','This Czechoslovak pressing'))]
 }),
 26595347: book({
  albumKey:'altin-gun-ask-2023',
  title:local('Один риф, два відчуття','One riff, two rooms'),
  hook:local('Спершу «Su Sızıyor» на платівці; потім той самий риф наживо в студії KEXP.','First “Su Sızıyor” on the record, then the same riff live in the KEXP studio.'),
  year:2023,
  visual:visual(0,local('На цьому європейському чорному LP «Su Sızıyor» стоїть другим на стороні A. Відкрий конверт і порівняй два способи побачити ту саму музику: обкладинку видання та виконання, де видно руки музикантів.','On this European black LP, “Su Sızıyor” comes second on side A. Open the sleeve and compare two ways to look at the same music: the cover, and a performance where you can watch the musicians’ hands.'),
   local('Лицьова обкладинка європейського видання Glitterbeat GBLP 138.','Front cover of the European Glitterbeat GBLP 138 edition.')),
  story:local(['У Aşk гурт знову записувався разом на стрічку. Тут давня мелодія рухається завдяки електричному сазу й ритм-секції, а не просто існує поверх них.','KEXP зняли їхнє виконання «Su Sızıyor» у Сіетлі вже після виходу альбому. Це той самий твір в іншій кімнаті, а не кадри сесії, з якої зроблено платівку.'],['For Aşk, the group went back to playing together on tape. Here the electric saz and the rhythm section give the old melody its forward motion rather than merely accompanying it.','KEXP filmed their performance of “Su Sızıyor” in Seattle after the record came out. It is the same song in another room, not footage from the LP’s recording session.']),
  cue:{position:'A2',track:'Su Sızıyor',note:local('Постав A2, дочекайся, як риф і ударні увійдуть у спільний пульс. У відео дивись, хто тримає повтор, коли голос тягне фразу трохи довше.','Play A2 until the riff and drums lock together. On film, watch who keeps the figure going when the singer stretches a phrase.')},
  media:media('live-video','https://www.youtube.com/watch?v=8RqihklMmMs',local('Дивитися «Su Sızıyor» на KEXP','Watch “Su Sızıyor” on KEXP'),local('KEXP · Сіетл · 14 листопада 2023 · студійне виконання наживо.','KEXP · Seattle · November 14, 2023 · live in the studio.')),
  sources:[source('https://altingun.bandcamp.com/album/a-k',local('Трекліст і кредити Aşk','Aşk track list and credits'))]
 }),
 13980605: book({
  albumKey:'louis-armstrong-lucerna-1965',
  title:local('З Праги у власний архів','From Prague to his own archive'),
  hook:local('Від конверта Panton до чеської концертної програми, яку Армстронґ зберіг удома.','From the Panton sleeve to the Czech concert programme Armstrong kept at home.'),
  year:1981,
  visual:visual(0,local('На конверті Panton у назві стоїть 1965. Це рік концерту, а не рік чехословацького пресингу: видання в цій колекції датоване 1981-м. Архівна програма концерту належить до події, а не до комплекту цього LP.','The Panton sleeve has 1965 in its title. That is the year of the performance, not of this Czechoslovak pressing, which is dated 1981. The archived programme belongs to the event, not to the contents of this LP.'),
   local('Лицьова обкладинка чехословацького видання Panton 8015 0075.','Front cover of the Czechoslovak Panton 8015 0075 edition.')),
  story:local(['У березні 1965 Армстронґ виступав у празькій Lucerna під час туру. Його музей опублікував не просто пізні фото: у власному архіві музиканта залишилась чеськомовна програма. Це предмет, який допомагає уявити зал у той вечір.','У цифровій виставці програма сусідить із фотографіями, згадками та аудіо першої сторони запису з Lucerna. Це контекст тієї події, не обіцянка ідентичного мастерингу.'],['In March 1965 Armstrong played Prague’s Lucerna during his tour. His museum put more than later photographs online: the Czech-language programme survived in his own papers. The physical object helps put you in the room.','The digital exhibition places the programme alongside photographs, recollections and audio of side one from Lucerna. It provides context for that event, rather than a promise of identical mastering.']),
  cue:{position:'A1',track:'When It’s Sleepy Time Down South',note:local('Почуй, як оркестр входить у «When It’s Sleepy Time Down South» на A1. На B6 та сама тема повертається: порівняй її роль на вході й на виході.','Listen to how the band enters “When It’s Sleepy Time Down South” at A1. The theme returns at B6: compare what it does on the way in and on the way out.')},
  media:media('archive','https://www.louisarmstronghouse.org/virtual-exhibits/hallo-satchmo-60th-anniversary-celebration-of-louis-armstrongs-1965-tour-of-prague/',local('Відкрити програму та запис Lucerna','Open the Lucerna programme and recording'),local('Louis Armstrong House Museum · Прага, березень 1965 · програма й аудіо першої сторони.','Louis Armstrong House Museum · Prague, March 1965 · programme and side-one audio.')),
  sources:[source('https://www.discogs.com/release/13980605',local('Дані пресингу Panton','Panton pressing notes'))]
 })
};
