// Short editorial translations/summaries of the print visible in the exact local sleeve scan.
// sourcePath anchors each entry to that photograph independently of gallery ordering.
function back(id,sourceLanguage,author,text){
 const attribution=author?' · '+author:'';
 return {
  galleryIndex:1,sourcePath:'/gallery/'+id+'-2.jpg',sourceLanguage,kind:'summary',text,
  credit:{uk:'Нотатка зі звороту конверта'+attribution,en:'Notes on the back of the sleeve'+attribution},
  ...(author?{author}:{})
 };
}
function print(id,galleryIndex,sourceLanguage,credit,text,details={}){
 return {galleryIndex,sourcePath:'/gallery/'+id+'-'+(galleryIndex+1)+'.jpg',sourceLanguage,kind:'summary',credit,text,...details};
}

export const printedSleeves={
 32903040:print(32903040,0,'en',{uk:'Червона смуга на обкладинці видання Target',en:'Red strip on the Target edition'},{
  uk:['Це лімітоване видання на одній платівці з непрозорого фіолетового вінілу. В анонсі акустичного концерту поруч із піснями Nirvana «Come As You Are» і «Pennyroyal Tea» названо дві кавер-версії — «The Man Who Sold the World» Девіда Бові та «Lake of Fire» гурту Meat Puppets.'],
  en:['The strip identifies a limited edition on a single opaque purple LP. Its introduction to the acoustic set pairs Nirvana’s “Come As You Are” and “Pennyroyal Tea” with two covers, David Bowie’s “The Man Who Sold the World” and the Meat Puppets’ “Lake of Fire”.']
 },{sourcePath:'/covers/59.jpg'}),
 1880076:{
  ...back(1880076,'cs','Stanislav Titz',{
   uk:['У тексті на звороті згадано, що 1933 року Голідей записала свою першу платівку, «Your Mother’s Son-in-Law», з оркестром Бенні Ґудмена. Поряд із портретом надруковано чеські назви пісень, а біля складу музикантів є окрема примітка про заміну барабанщика.','Тітц звертає увагу на те, як Голідей змінює знайомі мелодії: ритмом фраз, ковзанням між нотами й вібрато наприкінці рядків. Він також називає саксофоніста Лестера Янґа автором її прізвиська Lady Day.',
   'Окрема колонка переносить читача до Лос-Анджелеса навесні 1952 року. Тут Голідей записувалася під опікою Нормана Ґранца. Першу сесію датовано 26 березня. У складі — трубач Чарлі Шейверс, тенор-саксофоніст Фліп Філліпс, піаніст Оскар Пітерсон, гітарист Барні Кессел, басист Рей Браун і барабанщик Елвін Столлер.'],
   en:['The back-sleeve essay recalls Holiday making her first record, “Your Mother’s Son-in-Law”, with Benny Goodman’s orchestra in 1933. The Czech song titles appear next to her portrait, and a footnote to the personnel identifies the change of drummer.','Titz draws attention to how Holiday reshapes a familiar song: with the rhythm of her phrases, slides between notes and vibrato at the ends of lines. He also credits saxophonist Lester Young with giving her the nickname Lady Day.',
   'A separate column takes the reader to Los Angeles in the spring of 1952, when Holiday recorded under the supervision of Norman Granz. The first date printed is 26 March. It lists Charlie Shavers on trumpet, Flip Phillips on tenor saxophone, Oscar Peterson on piano, Barney Kessel on guitar, Ray Brown on bass and Alvin Stoller on drums.']
  }),
  excerpt:{uk:'Той самий склад, лише за барабанами Дж. К. Герд замінив Елвіна Столлера.',en:'Same line-up, except that J. C. Heard replaced Alvin Stoller on drums.'}
 },
 5581620:back(5581620,'sk','Ľubomír Dorůžka',{
  uk:['Дорожка нагадує, що період найбільшої слави оркестру тривав менш як шість років. Міллер заснував власний склад 1937-го й два роки змінював музикантів та збирав оркестр заново. Перші успіхи прийшли 1939-го: автор пов’язує їх із точністю ансамблю й аранжуваннями. Кларнет вів групу саксофонів, його партію дублювали октавою нижче, а повторювані рифи поступово нарощували напруження.',
   'Окремо Дорожка згадує фільм «Sun Valley Serenade»: оркестр знявся в ньому 1941 року, а після війни стрічку знову й знову показували в Європі. Сам Міллер цього не побачив: 1942-го він добровільно пішов до армії, а в грудні 1944-го його літак зник над Ла-Маншем. Автор завершує думкою про те, як після війни звучання Міллера перейняли свінгові оркестри по всьому світу.'],
  en:['Dorůžka puts the orchestra’s busiest and most successful period at under six years. Miller formed his own band in 1937 and spent two years changing and rebuilding it. Its first breakthrough came in 1939; the writer credits tight ensemble playing and precise arrangements. A clarinet led the saxophones, its line doubled an octave below, while repeating riffs built tension.',
   'He recalls the orchestra filming Sun Valley Serenade in 1941 and the film returning to European screens after the war. Miller had volunteered for the army in 1942; his plane disappeared over the Channel in December 1944. Dorůžka ends by following the band’s sound into postwar swing orchestras around the world.']
 }),
 13980605:back(13980605,'cs','Ivan Englich',{
  uk:['Енґліх пише, що 1965 року Армстронґ прийняв запрошення «Прагоконцерту» виступити в «Люцерні». Він провів у Празі десять днів з All Stars, співачкою та дружиною Люсіль. Автор окремо згадує реакцію публіки, яка так сподобалася Армстронґу, та джем у театрі «Семафор»: попри втому після виступів, музикант і сам приєднався.',
   'Для платівки використали вибірку з монозапису концерту, зробленого Чехословацьким радіо. Наприкінці Енґліх звертається до слухача: у вашій колекції можуть бути якісніші записи цих номерів, але не в тому складі й не так, як вони прозвучали того вечора в «Люцерні».'],
  en:['Englich writes that Armstrong accepted Pragokoncert’s invitation to play Lucerna in 1965. He spent ten days in Prague with his All Stars, a singer and his wife Lucille. The author remembers how much Armstrong liked the audience’s response and recalls a jam at the Semafor theatre: despite being tired from the shows, Armstrong joined in.',
   'The LP draws on a mono recording made by Czechoslovak Radio. Englich ends by addressing the listener: you may have better recordings of the same numbers, but not with the line-up and performance heard at Lucerna.']
 }),
 2137428:back(2137428,'en','Mirek Černý',{
  uk:['Черний пише, що Кеш розпізнається одразу, навіть коли співає матеріал, який виконували й інші. Його цікавить не лише репертуар: у нотатці він виділяє стриманий голос і гумор Кеша, а саму фразу, якою співак представився на концерті, залишає наостанок.',
   'На конверті сусідять чеський і англійський тексти. У біографічній частині автор повертається до перших років Кеша в Мемфісі, записів для Sun і переходу на Columbia у 1958 році. Окремо згадано його співпрацю з Джун Картер та пісню «Jackson».',
   'Зліва від нарису надруковано склад празького концерту. Маршалл Ґрант грав на бас-гітарі, В. С. «Флюк» Голланд — на барабанах, Боб Вуттон і Джеррі Генслі — на гітарах, Ерл Болл — на фортепіано. Поряд з англійськими назвами пісень надруковано чеські, зокрема «Ohnivý kruh» — «Вогняне кільце».'],
  en:['Černý argues that Cash is recognisable even when he sings material others have performed. Rather than dwelling only on the repertoire, he points to Cash’s understated delivery and humour, saving the singer’s own familiar stage greeting for the end.',
   'The Czech and English essays sit side by side. The biographical passage goes back to Cash’s early years in Memphis, his recordings for Sun and his move to Columbia in 1958. It singles out his partnership with June Carter and their recording of “Jackson”.',
   'The Prague concert personnel appear to the left. Marshall Grant played bass, W. S. “Fluke” Holland drums, Bob Wootton and Jerry Hensley guitars and Earl Ball piano. The song titles are paired with Czech translations, including “Ohnivý kruh” for “Ring of Fire”.']
 }),
 3397212:back(3397212,'cs',null,{
  uk:['Автор згадує, що 1962 року Карел Мареш почув Ольмерову в кав’ярні й привів її до театру «Семафор». Цю платівку автор виокремлює за звучання сучасного біґ-бенду: майже весь репертуар аранжував Міхал Коцаб, а тексти, які написав Йозеф Новотний, автор виділяє окремо.'],
  en:['The notes recall that Karel Mareš heard Olmerová in a café in 1962 and brought her to the Semafor theatre. What sets this LP apart for the writer is the sound of a modern big band: Michael Kocáb arranged almost the entire programme, and the essay singles out Josef Novotný’s lyrics.']
 }),
 2696919:back(2696919,'cs','Alexander Goldscheider',{
  uk:['Ґолдшайдер розбирає довгу заголовну композицію Yes як єдине ціле, а не як набір номерів. Між початковим блоком і поверненням теми він виділяє спокійніший третій розділ «Stoupám, klesám» («I Get Up I Get Down»), де голоси й клавішні змінюють фактуру.',
   'На чеському конверті чотири розділи сюїти мають власні назви. Українською їх можна передати як «Непохитний випадок», «Суцільна масова незгода», «Підіймаюся, опускаюся» та «Пори року людини». У перших двох розділах автор радить стежити за короткими мотивами, які музиканти підхоплюють і змінюють.',
   'Поруч із зеленою емблемою надруковано склад квінтету. Джон Андерсон співає, Білл Бруфорд грає на ударних, Стів Гау — на гітарі, Кріс Сквайр — на бас-гітарі, Рік Вейкман — на клавішних.'],
  en:['Goldscheider reads the long Yes title suite as a whole rather than a string of separate numbers. Between the opening material and the return of its theme, he points to the quieter third section, “Stoupám, klesám” (“I Get Up I Get Down”), where voices and keyboards change the texture.',
   'The sleeve gives Czech titles to the four movements, corresponding to “The Solid Time of Change”, “Total Mass Retain”, “I Get Up I Get Down” and “Seasons of Man”. In the first two the writer asks us to follow the short motifs the players take up and transform.',
   'Beside the green emblem the sleeve sets out the quintet. Jon Anderson sings, Bill Bruford plays drums, Steve Howe guitar, Chris Squire bass and Rick Wakeman keyboards.']
 }),
 3615256:back(3615256,'cs','Lubomír Dorůžka',{
  uk:['У нотатці наголошено, що ансамбль під керівництвом Ґюнтера Шуллера повернувся до ранніх оркестровок регтаймів, пов’язаних із Джоном Старком і Д. С. Де Лайлом. У переліку п’єс «The Entertainer» стоїть двічі: платівка дає порівняти два трактування однієї мелодії.'],
  en:['The notes emphasise that Gunther Schuller’s ensemble returned to early ragtime arrangements associated with John Stark and D. S. De Lisle. “The Entertainer” appears twice in the printed list, inviting a comparison of two readings of the same tune.']
 }),
 5041027:back(5041027,'cs',null,{
  uk:['У нотатці бахівські транскрипції Стоковського подано як спосіб по-новому почути поліфонію: оркестрові барви змінюють звучання, але не скасовують самої музичної побудови. Наприкінці автор згадує, що запис зробили після виступів Стоковського з Чеською філармонією 1972 року.'],
  en:['The sleeve presents Stokowski’s Bach transcriptions as another way to hear the polyphony: orchestral colours change its sound without replacing the underlying musical structure. The note closes by saying the recording followed Stokowski’s concerts with the Czech Philharmonic in 1972.']
 }),
 3765228:back(3765228,'cs','Jaromír Tůma',{
  uk:['Тума пов’язує назву «Ghost in the Machine» з книжкою Артура Кестлера й переказує, як Стінґ відштовхнувся від її ідей, коли писав пісні. Він також називає Монсеррат місцем запису основної частини альбому, окремо згадуючи «Every Little Thing She Does Is Magic».',
   'Початок історії Тума датує лютим 1977 року. За кілька місяців після заснування The Police виступили в програмі Cherry Vanilla, а перший сингл «Fall Out» випустили власним коштом. Невдовзі гурт уклав контракт з A&M і з’явився сингл «Roxanne».',
   'Енді Саммерс прийшов на місце першого гітариста Анрі Падовані. Тума наводить пояснення Саммерса, чому він не квапиться грати соло. Трьом музикантам потрібно заповнити весь простір пісні, тож важливіше добирати гітарні співзвуччя й тембри.',
   'У текстах Стінга автор чує тривогу через політику, злидні й загрозу війни. Він звертає увагу й на суперечність у назві альбому. Сам Стюарт Коупленд жартував, що техніка в студії іноді наче набуває власної волі. У фіналі платівки звучить його «Darkness», на чеському конверті — «Temnota».'],
  en:['Tůma connects “Ghost in the Machine” with Arthur Koestler’s book and describes how its ideas fed into Sting’s writing. He also identifies Montserrat as the place where most of the album was recorded, treating “Every Little Thing She Does Is Magic” as the exception.',
   'Tůma dates the beginning to February 1977. Within months of forming, the Police appeared on a bill with Cherry Vanilla and paid for the release of their first single, “Fall Out”. A deal with A&M and the single “Roxanne” followed.',
   'Andy Summers took over from the first guitarist, Henri Padovani. Tůma relates Summers’ explanation for his reluctance to play solos. In a trio the players have a whole song’s worth of space to fill, so the colours and voicings of the guitar chords matter more.',
   'The writer hears fears about politics, poverty and war in Sting’s lyrics. He also finds a second reading of the album title in Stewart Copeland’s joke about studio machinery sometimes developing a mind of its own. Copeland’s “Darkness”, printed here as “Temnota”, closes the record.']
 }),
 943336:back(943336,'en',null,{
  uk:['На конверті кожна пісня має власну коротку примітку. Автор згадує, як мотив Клода Дебюссі став «My Reverie» в адаптації Ларрі Клінтона, а Міллер записав її з вокалом Рея Еберлі. Окремо виділено «Runnin’ Wild»: швидкий номер служить прикладом точності оркестру.'],
  en:['The sleeve gives each track a short note of its own. It traces “My Reverie” from a Claude Debussy melody through Larry Clinton’s adaptation to Miller’s recording with Ray Eberle. “Runnin’ Wild” is singled out as a fast number that shows the orchestra’s precision.']
 }),
 2916376:{
  galleryIndex:5,sourcePath:'/gallery/2916376-6.jpg',sourceLanguage:'cs',kind:'summary',author:'Jaromír Tůma',
  credit:{uk:'Друкована вкладка · Jaromír Tůma',en:'Printed insert · Jaromír Tůma'},
  text:{
   uk:['Тума веде від чехословацького видання «Na samém kraji útesu» до гурту, який після перерви повернувся з 90125. У центрі нової історії Тревор Рабін і Тревор Горн: перший прийшов із гітарою та піснями, другий після Buggles і короткого періоду в Yes повернувся вже як продюсер.',
   'Тума повертається до березня 1980 року. Після відходу Джона Андерсона й Ріка Вейкмана до Стіва Гау, Кріса Сквайра та Алана Вайта приєдналися Джефф Даунс і Тревор Горн. За рік до того їхній дует Buggles підкорив хіт-паради з «Video Killed the Radio Star». Після альбому «Drama» й гастролей гурт розійшовся.',
   'Кожен із новачків пішов своїм шляхом. Даунс опинився в Asia, а Горн почав працювати в студії з ABC, Малколмом Маклареном і Frankie Goes to Hollywood. Успіх «Owner of a Lonely Heart» приніс відновленому гурту перше місце в американському чарті синглів.',
   'Автор пропонує почути обидві сторони цих змін уже на першій стороні платівки. Після коротких, гострих вступних звуків хіта варто вслухатися в інструментальну «Cinema», партію баса Сквайра та гітару Рабіна, яку він порівнює з манерою Гау.'],
   en:['Tůma follows the band from the earlier Czechoslovak issue of Close to the Edge to its comeback with 90125. Two Trevors drive the new chapter: Rabin arrives with guitar and songs, and Horn, formerly of the Buggles and briefly of Yes, returns as producer.',
   'Tůma goes back to March 1980. After Jon Anderson and Rick Wakeman left, Geoff Downes and Trevor Horn joined Steve Howe, Chris Squire and Alan White. A year earlier the newcomers had been in the charts as the Buggles with “Video Killed the Radio Star”. After Drama and a tour the band broke up.',
   'The two newcomers took different routes. Downes went on to Asia, while Horn worked in the studio with ABC, Malcolm McLaren and Frankie Goes to Hollywood. “Owner of a Lonely Heart” gave the reunited Yes their first American number one single.',
   'The writer finds both sides of the transformation on the first side of the record. After the sharp opening sounds of the hit he draws attention to the instrumental “Cinema”, Squire’s bass and Rabin’s guitar, which he compares with Howe’s playing.']
  }
 },
 4527412:{
  galleryIndex:5,sourcePath:'/gallery/4527412-6.jpg',sourceLanguage:'en',kind:'summary',
  credit:{uk:'Друкована сторінка з біографічними нотатками й кредитами',en:'Printed page with biographies and credits'},
  text:{
   uk:['У друкованій біографічній нотатці Еріка Вулфсона названо архітектором проєкту: його захоплення Едґаром Алланом По підказало ідею концептуального альбому. Ендрю Пауелла окремо відзначено не лише за оркестровки: він співавтор сюїти «The Fall of the House of Usher».'],
   en:['The printed biography casts Eric Woolfson as the project’s architect: his interest in Edgar Allan Poe prompted the concept album. Andrew Powell is credited for more than orchestration; he also co-wrote “The Fall of the House of Usher”.']
  }
 },
 444014:back(444014,'de','Rainer Bratfisch',{
  uk:['Братфіш проводить Клептона від Yardbirds і Bluesbreakers до Cream та сольних робіт. Це не підбірка лише власних композицій: уже перші рядки конверта поруч із назвою пісні друкують її автора, зокрема Дж. Дж. Кейла біля «After Midnight» і Боба Марлі біля «I Shot the Sheriff».'],
  en:['Bratfisch follows Clapton from the Yardbirds and Bluesbreakers through Cream to his solo work. The selection is not limited to Clapton’s own writing: the sleeve prints songwriters alongside track names, including J. J. Cale for “After Midnight” and Bob Marley for “I Shot the Sheriff”.']
 }),
 11019307:{
  galleryIndex:1,sourcePath:'/gallery/11019307-2.jpg',sourceLanguage:'cs',kind:'summary',
  credit:{uk:'Друкований фрагмент із даними запису',en:'Printed detail with recording credits'},
  text:{
   uk:['Цей фрагмент фіксує місце й дати саме цього запису: студія Supraphon у празькому Домі митців, 5–9 квітня 1982 року. Лубомір Матл диригує хором та оркестром, а партію органа виконує Ярослав Тврзський.'],
   en:['The printed detail specifies the place and dates of this recording: Supraphon’s studio at Prague’s House of Artists, 5–9 April 1982. Lubomír Mátl conducts the chorus and orchestra, and Jaroslav Tvrzský plays the organ.']
  }
 },
 27035835:{
  galleryIndex:5,sourcePath:'/gallery/27035835-6.jpg',sourceLanguage:'cs',kind:'summary',author:'Ondřej Jurásek',
  credit:{uk:'Друкована вкладка «Návraty Karla Kryla» · Ondřej Jurásek',en:'Printed “Návraty Karla Kryla” insert · Ondřej Jurásek'},
  excerpt:{uk:'Літаком до Сіднея я дістаюся за 16 годин. А до Пльзеня мені знадобилося двадцять років.',en:'I can fly to Sydney in sixteen hours. It took me twenty years to get to Plzeň.'},
  text:{
   uk:['Юрасек зіставляє швидкий переліт Крила із Сіднея з двадцятьма роками, що знадобилися йому, аби повернутися з концертом до Пльзеня. Два концерти 10 і 11 січня 1990 року доповнювали пресконференція й нічний джем зі скрипалем Міланом Бенедіктом Карпішеком. Запис зробили в Домі культури біля Радбузи, якого вже немає.'],
   en:['Jurásek contrasts Kryl’s quick flight from Sydney with the twenty years it took him to return to Plzeň for a concert. The two concerts on 10 and 11 January 1990 were accompanied by a press conference and a late-night jam with violinist Milan Benedikt Karpíšek. The recording was made at the now-demolished House of Culture by the Radbuza.']
  }
 },
 37966632:{
  ...back(37966632,'uk',null,{
   uk:['На конверті гурт представляє десять пісень із перших п’яти років як портрет свого покоління. Поруч опиняються ностальгія «2007», досвід війни в «Краще, що сталось за цю війну» та жартівливий «Сервант», який текст називає неофіційним символом гурту.'],
   en:['The sleeve presents ten songs from the first five years as a portrait of the band’s generation. It puts the nostalgia of “2007” alongside a reflection on war and the playful “Сервант” (“Sideboard”), which the notes call the band’s unofficial emblem.']
  }),
  galleryIndex:6,sourcePath:'/gallery/37966632-7.jpg'
 },
 5515083:{
  galleryIndex:4,sourcePath:'/gallery/5515083-5.jpg',sourceLanguage:'en',kind:'summary',
  credit:{uk:'Друкована сторінка з хронологією Едґара Аллана По',en:'Printed page with an Edgar Allan Poe chronology'},
  text:{
   uk:['Вкладка тут не пояснює студійні сесії: вона дає хронологію життя По. Серед її віх — літературна премія 1833 року за «MS. Found in a Bottle» і публікація «The Raven» 1845-го. Так конверт підказує читати альбом поруч з автором, а не лише стежити за треклістом.'],
   en:['Instead of explaining the recording sessions, this insert gives a chronology of Poe’s life. Its milestones include the 1833 literary prize for “MS. Found in a Bottle” and the publication of “The Raven” in 1845, inviting listeners to read alongside the record rather than only follow the track list.']
  }
 },
 773190:{
  galleryIndex:2,sourcePath:'/gallery/773190-3.jpg',sourceLanguage:'en',kind:'summary',surface:'insert',
  credit:{uk:'Внутрішня сторінка розвороту: вступ до альбому й вихідні дані',en:'Inside the gatefold: the printed introduction and credits'},
  text:{
   uk:['Поряд із портретом надруковано короткий вступ. Історія починається не в далекому майбутньому, а з винайдення колеса. Від цього моменту автори ведуть дві протилежні лінії: машина набирає сили, а людське панування слабшає. Застереження наприкінці звучить майже як переказ історії створення: людина зробила робота за власною подобою і цим поставила під загрозу своє місце.',
    'У кредитах є один виняток із авторства Вулфсона й Парсонса: «Total Eclipse» написав Ендрю Пауелл. Він також аранжував і диригував оркестром та хором. Вулфсона й Парсонса вказано біля Projectron і вокодера. Запис та зведення в Abbey Road датовано груднем 1976-го — березнем 1977-го. За оформлення й фотографію відповідає Hipgnosis, за дизайн робота — Джордж Гарді.'],
   en:['The printed introduction beside the portrait begins not in the far future but with the discovery of the wheel. From there it follows two opposing paths: machines gain power while human dominance ebbs. The warning ends on a creation-story note: by making a robot after its own likeness, humankind may have put its place at risk.',
    'The printed songwriting credits make one exception to Woolfson and Parsons: Andrew Powell wrote “Total Eclipse” and arranged and conducted the orchestra and choir. Woolfson and Parsons are listed on Projectron and vocoder. The sleeve dates recording and mixing at Abbey Road to December 1976–March 1977, and credits Hipgnosis with sleeve design and photography and George Hardie with robot design.']
  }
 },
 8250317:back(8250317,'cs','Jiří Černý',{
  uk:['Їржі Черний веде Матушку від навчання склярству в Подєбрадах і роботи на фабриці Moser до празької «Редути». У «Редуті» співак з’являється вже з басом, ударними й банджо. У тексті він також згадує, як приїхав до Праги з двома сорочками й гітарою, а наступного дня в «Семафорі» вже вчив першу роль.'],
  en:['Jiří Černý follows Matuška from a glassmaking apprenticeship in Poděbrady and work at Moser to Prague’s Reduta. There the singer appears with bass, percussion and banjo. He also recalls arriving in Prague with two shirts and a guitar, then learning his first part at Semafor the next day.']
 }),
 3925223:print(3925223,4,'cs',{uk:'Чеська вкладка Supraphon',en:'Czech Supraphon insert'},{
  uk:['Вкладка веде від ранніх Pink Floyd із Сідом Барреттом до гурту, що записав «The Dark Side of the Moon». Автор згадує, що на ранніх концертах імпровізація й світлові ефекти були частиною спільного задуму, а після Барретта Девід Ґілмор привніс у музику інший гітарний голос.',
   'У 1965 році басист Роджер Вотерс, клавішник Річард Райт і барабанщик Нік Мейсон ще вивчали архітектуру. З ними грав Сід Барретт, студент художньої школи. У Лондоні саме виникали клуби, де довга імпровізація могла розгортатися разом із проєкціями світла й кольору.',
   'Чеський автор проводить читача від перших синглів крізь зміни складу до довших творів. Поруч із гуртом у цій історії постають його сучасники — від The Rolling Stones і Cream до The Moody Blues. Наприкінці автор повертається до самої платівки та згадує «Money» і «Brain Damage». На вкладці стоїть дата — 1978 рік.'],
  en:['The insert traces Pink Floyd from their early days with Syd Barrett to the group that made The Dark Side of the Moon. It recalls early concerts in which improvisation and lighting belonged to the same performance, before David Gilmour brought a different guitar voice to the band.',
   'In 1965 bassist Roger Waters, keyboard player Richard Wright and drummer Nick Mason were still studying architecture. Syd Barrett, an art student, played with them. London was beginning to offer club spaces where a long improvisation could unfold together with projections of light and colour.',
   'The Czech writer follows the early singles and the change of personnel into the longer works. Alongside Pink Floyd he places their contemporaries, from the Rolling Stones and Cream to the Moody Blues. The last paragraph returns to the record itself, singling out “Money” and “Brain Damage”. The insert is dated 1978.']
 },{surface:'insert'}),
 2012409:back(2012409,'cs',null,{
  uk:['Чеський текст проводить Мадонну від танців і нью-йоркських клубів до дебютного альбому, «Like a Virgin» і «True Blue». Для останнього відзначено її спільну продюсерську роботу з Петом Леонардом і Стівеном Бреєм. З обох боків нарису надруковано чеські назви пісень.', 'Ці назви на обкладинці іноді тлумачать, а не буквально перекладають: «True Blue» тут означає «Opravdu smutná» («Справді сумна»), а «La Isla Bonita» подано як «Dobrý ostrov» («Добрий острів»). Для «Live to Tell» використали розгорнуту назву «Chci žít, abych mohla vyprávět» («Хочу жити, щоб могла розповісти»).'],
  en:['The Czech essay follows Madonna from dance and New York clubs through her debut, Like a Virgin and True Blue. For the latter, it highlights her production work with Pat Leonard and Stephen Bray. The track lists on either side give Czech titles.', 'Some of those lines interpret rather than literally translate: “True Blue” becomes “Opravdu smutná” (really sad), and “La Isla Bonita” is printed as “Dobrý ostrov” (good island). “Live to Tell” gets the fuller “Chci žít, abych mohla vyprávět” (I want to live so I can tell).']
 }),
 23512070:back(23512070,'en','Brian Morton',{
  uk:['Браян Мортон розпочинає з парадокса. У 1957 році Сінатра виступив у пресі проти рок-н-ролу майже тими самими словами, якими старше покоління колись засуджувало джаз. Та наступного року серед найуспішніших альбомів опинилися одразу дві його платівки — «Only the Lonely» та «Come Fly with Me».',
   'Цей альбом мав стати першим у трилогії, яку продовжили «Come Dance with Me!» та «Come Swing with Me!». Продюсер Войл Ґілмор приніс співакові ескіз першої обкладинки. За спогадами Джорджа Мартіна, який тоді був у будівлі Capitol, Сінатра розлютився. Малюнок здався йому рекламою Pan Am або TWA.',
   'Мортон бачить у цьому певну іронію. Платівка стала музикою для людей, у чиє життя саме входили авіаподорожі, великі автомобілі й домашні стереосистеми. Поруч із текстом надруковано місце й час запису — Лос-Анджелес, жовтень 1957 року. Супроводжував Сінатру оркестр Біллі Мея.'],
  en:['Brian Morton opens with a paradox. In a 1957 magazine article Sinatra attacked rock ’n’ roll in much the same language an older generation had used against jazz. Yet the following year two of the biggest albums were his own, Only the Lonely and Come Fly with Me.',
   'This was to be the first of a trilogy, followed by Come Dance with Me! and Come Swing with Me! Producer Voyle Gilmore brought the singer a draft of the first cover. George Martin, who was in the Capitol building at the time, recalled Sinatra’s furious reaction. To him it looked like an advertisement for Pan Am or TWA.',
   'Morton sees an irony in that objection. The record became a soundtrack for people just getting used to air travel, big cars and hi-fi systems at home. Beside the essay, the session credits place Sinatra with Billy May and his orchestra in Los Angeles in October 1957.']
 }),
 4492798:print(4492798,2,'en',{uk:'Зворот із передруком оригінальних нотаток Capitol (без підпису)',en:'Back sleeve reprinting the original unsigned Capitol notes'},{
  uk:['Автор оригінальної нотатки Capitol запрошує у звичайну студію. Стільці, пюпітри й диригентський подіум нагадують шкільний оркестр. Люмінесцентні лампи світять так само різко, як в офісі. Продюсер нервує, бо запис відстає від графіка.',
   'Часом атмосфера змінюється. Працівники тісняться в студії, прислухається навіть прибиральник, який щодня чує чудових виконавців. Саме так відбувалися сесії Сінатри. Попри численні повтори окремих фраз він тримав увагу слухачів так само, як на сцені нічного клубу.',
   'Для альбому знадобилося п’ять сесій. Сінатра стояв перед мікрофоном, майже весь час тримаючи руки в кишенях. Щойно він починав співати, його поза ледь помітно змінювалася. Так, за словами автора, народжувався настрій самотності.'],
  en:['The original Capitol writer takes us into an ordinary studio. The chairs, music stands and podium recall a school band room. Fluorescent lights glare like office lights. A producer in shirtsleeves worries that the session is running late.',
   'Occasionally the atmosphere changes. Employees crowd in and even the janitor, used to hearing exceptional players every day, stops to listen. Sinatra’s sessions were like that. Through repeated takes of a single passage he could hold the room as he would an audience in a nightclub.',
   'The album took five sessions. Sinatra stood before the microphone with his hands almost always in his pockets. As he began to sing his posture changed almost imperceptibly. The writer remembers that small movement as the beginning of the record’s extraordinary sense of loneliness.']
 }),
 3689040:print(3689040,5,'en',{uk:'Сторінка з треклістом і концертними кредитами',en:'Printed track list and live credits'},{
  uk:['Кредити розділяють ударні партії: Алана Вайта зазначено для більшості записів, а Білла Бруфорда окремо для «Perpetual Change», «Long Distance Runaround» і «The Fish». Так список творів під однією обкладинкою зберігає слід зміни складу.'],
  en:['The credits split the drum parts: Alan White plays on most of the recordings, while Bill Bruford is singled out for “Perpetual Change”, “Long Distance Runaround” and “The Fish”. The track list thus preserves a line-up change within one album.']
 },{surface:'insert',contentType:'credits'}),
 26595347:print(26595347,1,'en',{uk:'Зворот із фотографіями ансамблю та студійними кредитами',en:'Back sleeve with band photographs and studio credits'},{
  uk:['Більшу частину «Aşk» записали у Schenk Studio в Амстердамі. Два винятки можна знайти за номером доріжки: B1 «Rakıya Su Katamam» і B3 «Kalk Gidelim» записані в студії Timmion Records у Гельсінкі. Авторів традиційних мелодій, де їх знають, наведено окремо.'],
  en:['Most of Aşk was recorded at Schenk Studio in Amsterdam. The sleeve identifies two exceptions by track number: B1 “Rakıya Su Katamam” and B3 “Kalk Gidelim” were recorded at Timmion Records Studios in Helsinki. The printed notes separately credit named songwriters where applicable.']
 },{contentType:'credits'}),
 30126572:print(30126572,4,'de',{uk:'Німецькі кредити на внутрішньому конверті',en:'German credits on the inner sleeve'},{
  uk:['Spliff взяли на себе аранжування й продюсування. Імре Серег записував гурт у його власній берлінській студії, Удо Арндт зводив матеріал в Audio Ton Studio. Унизу зазначено адресу для листів: через Fabrik Rakete на Цоссенер-штрасе в Берліні.'],
  en:['Spliff took charge of the arrangements and production. Imre Sereg recorded the band in its own Berlin studio, while Udo Arndt mixed it at Audio Ton Studio. The bottom of the inner sleeve gives fans a Berlin mailing address, care of Fabrik Rakete.']
 },{surface:'insert',contentType:'credits'}),
 1199162:print(1199162,1,'en',{uk:'Підписи до портретів і студійні кредити на звороті',en:'Portrait captions and studio credits on the back'},{
  uk:['Підписи поруч із портретами уточнюють, хто за що відповідав: у Кріса Стейна окремо зазначено гітару з E-Bow у «Sniper», а у Джиммі Дестрі — три різні клавішні інструменти та рояль. Студійні кредити внизу повертають до Plaza Sound у Нью-Йорку.'],
  en:['The portrait captions name instruments as well as players: Chris Stein is credited with E-Bow guitar on “Sniper”, while Jimmy Destri lists three keyboards in addition to grand piano. The studio credits at the bottom place recording at Plaza Sound in New York.']
 },{contentType:'credits'}),
 11202981:print(11202981,1,'en',{uk:'Зворот із кредитами оформлення',en:'Back sleeve with artwork credits'},{
  uk:['На конверті «Ram» Пол і Лінда підписані як співпродюсери. У кредитах до оформлення роботу розділили: фотографія обкладинки належить Лінді, художнє оформлення — Полу.'],
  en:['The Ram sleeve names Paul and Linda as co-producers. It also distinguishes their roles in making the cover: Linda is credited with photography and Paul with the artwork.']
 },{contentType:'credits'}),
 7097051:print(7097051,5,'en',{uk:'Деталь друкованих студійних кредитів',en:'Close-up of the printed studio credits'},{
  uk:['Між іменами тріо й студійними даними вмістився один гість: Кірк Кеннінґ грає на віолончелі в «Something in the Way». Конверт відрізняє місце запису від місця зведення: Sound City у Ван-Найсі та Scream у Студіо-Сіті відповідно.'],
  en:['Between the trio’s names and the studio details is one guest credit: Kirk Canning plays cello on “Something in the Way”. The print distinguishes the recording location, Sound City in Van Nuys, from the mixing location, Scream in Studio City.']
 },{surface:'insert',contentType:'credits'}),
 6224514:print(6224514,6,'en',{uk:'Внутрішній конверт із символами та кредитами',en:'Inner sleeve with symbols and credits'},{
  uk:['Над треклістом стоять чотири великі символи, а біля «The Battle of Evermore» є ще один, менший. Під списком той самий знак відсилає до кредиту Сенді Денні: вона з’являється на платівці з дозволу Island Records.'],
  en:['Four large symbols sit above the track list, but a smaller fifth mark appears beside “The Battle of Evermore”. Under the list, that same mark points to the credit for Sandy Denny, who appears courtesy of Island Records.']
 },{surface:'insert',contentType:'credits'}),
 24459266:print(24459266,2,'en',{uk:'Зворот із треклістом і кредитами гітаристів',en:'Back sleeve with the track list and guitar credits'},{
  uk:['Замість одного переліку гостей зворот прив’язує їх до конкретних пісень. Джефф Бек зазначений у заголовній «Patient Number 9» і «A Thousand Shades», Тоні Айоммі — в «No Escape from Now» і «Degradation Rules». Продюсера Ендрю Вотта підписано окремо внизу.'],
  en:['Instead of a single guest list, the sleeve connects players to individual songs. Jeff Beck is credited on “Patient Number 9” and “A Thousand Shades”, Tony Iommi on “No Escape from Now” and “Degradation Rules”. Producer Andrew Watt gets a separate line below.']
 },{contentType:'credits'}),
 2227128:print(2227128,6,'en',{uk:'Деталь внутрішнього конверта з кредитами',en:'Close-up of the inner-sleeve credits'},{
  uk:['Кредити до бек-вокалу уточнюють два винятки. У «Lone Wolf» з Рубі Тернер співає хор Монтсеррату, а «Chippin’ Away» має окремо названий гурт бек-вокалістів. Для «So It Goes…» Метті Батлеру жартівливо відведено театральну роль.'],
  en:['The backing-vocal credit gives two exceptions. Ruby Turner is joined by the Montserrat choir on “Lone Wolf”, while “Chippin’ Away” names a separate group of backing singers. Matt Butler receives a playful theatrical credit on “So It Goes…”.']
 },{surface:'insert',contentType:'credits'}),
 12112689:print(12112689,1,'tr',{uk:'Зворот із турецькими авторськими кредитами',en:'Back sleeve with Turkish songwriting credits'},{
  uk:['Поруч із фотографіями є окремі кредити до тексту та музики. «Sarı Çizmeli Mehmet Ağa» позначена як твір Бариша Манчо, а для «Çoban Yıldızı» його кредит стосується музики та оповіді. Видання також вказує, що запис перенесли з аналогових майстер-стрічок.'],
  en:['Beside the photographs, the Turkish print distinguishes lyrics from music. It credits Barış Manço for “Sarı Çizmeli Mehmet Ağa”, and for the music and story of “Çoban Yıldızı”. This edition also says it was transferred from analogue master tapes.']
 },{contentType:'credits'}),
 36569143:print(36569143,3,'uk',{uk:'Зворот конверта Aby Sho Mzk / Igor Shamych',en:'Back of the Aby Sho Mzk / Igor Shamych sleeve'},{
  uk:['На конверті треклист розкладено на чотири сторони по три композиції. Сторону B відкриває «На дорогах», і поруч із назвою прямо вказано автора вірша: Максим Кривцов. Також на звороті підписано гостей: Христину Соловій у «Холодній крові», Кургана в «Хаха» і Signals Feed The Void у «Сансет 2».'],
  en:['The back sleeve lays out four sides of three tracks each. Side B opens with “На дорогах” (“On the Roads”), with the poem explicitly credited to Maksym Kryvtsov next to the title. The sleeve also names the guests: Khrystyna Soloviy on “Холодна кров”, Kurhan on “Хаха”, and Signals Feed The Void on “Сансет 2”.']
 },{contentType:'tracklist'}),

 152946:print(152946,3,'en',{uk:'Зворот конверта',en:'Back sleeve'},{
  uk:['На чорному звороті конверта дев’ять назв ідуть одним рукописним списком. Лише в третій, «The Girl Is Mine», у дужках з’являється ім’я запрошеного співака Пола Маккартні. Під останньою піснею вказано продюсера Квінсі Джонса та співпродюсера Майкла Джексона.'],
  en:['The nine titles form one handwritten list on the black back cover. Only the third, “The Girl Is Mine”, adds a guest singer in parentheses, Paul McCartney. Beneath the last song the sleeve credits Quincy Jones as producer and Michael Jackson as co-producer.']
 },{contentType:'credits'}),
 373919:print(373919,1,'en',{uk:'Розворот конверта',en:'Gatefold'},{
  uk:['Продюсер і звукорежисер — Алан Парсонс, виконавчий продюсер — Ерік Вулфсон. Ендрю Пауелл написав оркестрові аранжування й диригував. Ритм-секцію склали Девід Пейтон на басу та Стюарт Елліотт на барабанах і перкусії.',
   'Поруч із текстами пісень позначено, хто веде кожну з них. «You Lie Down with Dogs» співає Ленні Закатек, «You Won’t Be There» — Дейв Таунсенд, а «If I Could Change Your Mind» — Леслі Данкан.'],
  en:['Alan Parsons produced and engineered the record, with Eric Woolfson as executive producer. Andrew Powell arranged and conducted the orchestra. David Paton on bass and Stuart Elliott on drums and percussion formed the rhythm section.',
   'The lyric columns identify the lead voices. Lenny Zakatek sings “You Lie Down with Dogs”, Dave Townsend sings “You Won’t Be There” and Lesley Duncan sings “If I Could Change Your Mind”.']
 },{contentType:'credits'}),
 380174:print(380174,5,'ru',{uk:'Текст Д. Ухова на розвороті',en:'Gatefold essay by D. Ukhov'},{
  uk:['На початку розповіді — троє лондонських студентів-архітекторів. Роджер Вотерс, Річард Райт і Нік Мейсон уже грали разом, але гурт постійно змінював назву й склад. Сід Барретт, студент художньої школи, запропонував назву Pink Floyd, поєднавши імена двох блюзменів — Пінка Андерсона і Флойда Каунсіла.',
   'У клубах «Marquee» та «UFO» музиканти поєднували звук зі світловими ефектами. У 1967-му вийшов сингл «Arnold Layne», а з програми концерту «Games for May» виросла пісня «See Emily Play». Автор веде читача від цих коротких пісень до експериментів «Ummagumma» та довгих композицій «Meddle».',
   'Окремо Ухов згадує концерт у Помпеях, музику для фільму Антоніоні «Забріскі-пойнт» і роботу звукорежисера Алана Парсонса над «The Dark Side of the Moon». Після «The Final Cut» шляхи музикантів розійшлися. У 1987 році Ґілмор, Райт і Мейсон знову працювали разом, а Вотерс випустив «Radio K.A.O.S.».',
   'У правій колонці перелічено музикантів цього туру. Разом із тріо грали Джон Карін, Тім Ренвік, Ґай Пратт, Ґері Волліс і саксофоніст Скотт Пейдж. Бек-вокал — Марґрет Тейлор, Рейчел Ф’юрі та Дурґа Макбрум.'],
  en:['The story opens with three architecture students in London. Roger Waters, Richard Wright and Nick Mason were already playing together, but the band kept changing its name and membership. Art student Syd Barrett proposed Pink Floyd, joining the names of bluesmen Pink Anderson and Floyd Council.',
   'At the Marquee and UFO clubs the players experimented with sound and light together. The single “Arnold Layne” appeared in 1967 and the concert programme Games for May gave rise to “See Emily Play”. Ukhov follows these short songs into the experiments of Ummagumma and the extended pieces on Meddle.',
   'He pauses over the performance at Pompeii, the score for Antonioni’s Zabriskie Point and Alan Parsons’ engineering on The Dark Side of the Moon. After The Final Cut the musicians went their separate ways. By 1987 Gilmour, Wright and Mason were working together again while Waters released Radio K.A.O.S.',
   'The right column lists the touring musicians. Jon Carin, Tim Renwick, Guy Pratt, Gary Wallis and saxophonist Scott Page joined the trio. Margret Taylor, Rachel Fury and Durga McBroom sang backing vocals.']
 },{secondPath:'/gallery/380174-7.jpg'}),
 721783:print(721783,4,'en',{uk:'Вкладка',en:'Insert'},{
  uk:['Альбом записували та зводили в лондонській студії Abbey Road з вересня 1977-го до лютого 1978 року. Алан Парсонс відповідав за продюсування та звук, Ендрю Пауелл — за аранжування й диригування оркестром і хором.',
   'Серед виконавців названо Ієна Бернсона на електрогітарі, Девіда Пейтона на басу й Стюарта Елліотта на ударних. За клавішні відповідали Ерік Вулфсон і Данкан Маккей. Дизайн обкладинки розробила студія Hipgnosis.'],
  en:['The album was recorded and mixed at Abbey Road Studios in London between September 1977 and February 1978. Alan Parsons produced and engineered the sessions. Andrew Powell arranged and conducted the orchestra and choir.',
   'The credits put Ian Bairnson on electric guitar, David Paton on bass and Stuart Elliott on drums. Eric Woolfson and Duncan Mackay share the keyboard credit. Hipgnosis designed the cover.']
 },{surface:'insert',contentType:'credits'}),
 993259:print(993259,3,'en',{uk:'Етикетка',en:'Record label'},{
  uk:['На першій стороні всього два концертні номери — «Rope Ladder to the Moon» авторства Брюса й Брауна та «Walking in the Park» Бонда. Продюсерами названо Джона Гайсмана і сам гурт Colosseum. На обідку етикетки Bronze зазначено виробника і дистриб’ютора Island Records.'],
  en:['Only two live numbers fill the first side, “Rope Ladder to the Moon” by Bruce and Brown and “Walking in the Park” by Bond. Jon Hiseman and Colosseum share the production credit. The rim of the Bronze label identifies Island Records as manufacturer and distributor.']
 },{surface:'label',contentType:'credits'}),
 1139484:print(1139484,2,'en',{uk:'Етикетка',en:'Record label'},{
  uk:['На етикетці RCA Victor у семи композицій першої сторони є лише одна відмінність в авторстві. Поряд із Бові під «Breaking Glass» вказані Девіс і Мюррей. Тривалість цієї пісні — лише хвилина й 42 секунди. Продюсували запис Девід Бові та Тоні Вісконті.'],
  en:['Of the seven tracks on the RCA Victor side A label, just one shares its writing credit. Davis and Murray appear alongside Bowie for “Breaking Glass”, timed at only a minute and 42 seconds. David Bowie and Tony Visconti produced the record.']
 },{surface:'label',contentType:'credits'}),
 2936804:print(2936804,2,'en',{uk:'Етикетка',en:'Record label'},{
  uk:['Під чотирма піснями першої сторони зазначено продюсерів Девіда Бові та Найла Роджерса. Звукорежисер — Боб Клірмаунтін із Fast Forward Productions. Лише біля «China Girl» поряд із Бові є друге ім’я — Іґґі Поп. Унизу етикетки EMI America надруковано «Виготовлено в Індії».'],
  en:['Beneath the four songs on side one, the label names David Bowie and Nile Rodgers as producers and Bob Clearmountain as engineer for Fast Forward Productions. Only “China Girl” has a second writer alongside Bowie, Iggy Pop. At the foot of the EMI America label is the line “Made in India”.']
 },{surface:'label',contentType:'credits'}),
 3113449:print(3113449,4,'en',{uk:'Етикетка',en:'Record label'},{
  uk:['Сторону A відкриває «Rock Around the Clock», а завершує власна пісня Білла Гейлі «Rock-a-Beatin’ Boogie». П’ять записів видано в Югославії за ліцензією шведської Sonet Records. Рецензент — Светолік Яковлєвич, головний редактор — Станко Терзич.'],
  en:['Side A runs from “Rock Around the Clock” to Bill Haley’s own “Rock-a-Beatin’ Boogie”. The five recordings were pressed in Yugoslavia under licence from Sonet Records of Sweden. The label names Svetolik Jakovljević as reviewer and Stanko Terzić as editor-in-chief.']
 },{surface:'label',contentType:'credits'}),
 3114789:print(3114789,2,'en',{uk:'Етикетка',en:'Record label'},{
  uk:['На етикетці CBS перед тривалістю кожної з п’яти пісень першої сторони вказано ще один час. Для «3/4 Time» Тоні Джо Вайта надруковано 0:18 і 4:20, для заголовної пісні Дж. Саллінса — 0:14 і 3:07. На зовнішньому обідку зазначено, що видання виготовлено в Югославії.'],
  en:['The CBS label gives two timings for each of the five tracks on the first side. Tony Joe White’s “3/4 Time” carries 0:18 and 4:20, followed by J. Sullins’ title song at 0:14 and 3:07. The manufacturing credit runs around the outer rim and places this pressing in Yugoslavia.']
 },{surface:'label',contentType:'credits'}),
 3142912:print(3142912,2,'en',{uk:'Етикетка',en:'Record label'},{
  uk:['Під логотипом Philips кожному номеру першої сторони відповідає окремий рік. Найраніший серед надрукованих — 1955 біля «Thirty Days», найпізніший — 1964 біля «Nadine». Унизу вказано походження записів — Chess. Рецензентом видання був С. Яковлєвич, головним редактором — С. Терзич.'],
  en:['Beneath the Philips logo a separate year is keyed to each track on side one. The earliest printed here is 1955 for “Thirty Days”, the latest 1964 for “Nadine”. The label identifies Chess as the source of the recordings and names S. Jakovljević as reviewer and S. Terzić as editor-in-chief.']
 },{surface:'label',contentType:'credits'}),
 6236802:print(6236802,1,'ru',{uk:'Текст Андрія Гаврилова на звороті конверта «Мелодії»',en:'Andrei Gavrilov’s back-sleeve essay for Melodiya'},{
  uk:['Гаврилов починає з британської сцени 1968 року. Хвиля популярності біту вже минала, і музиканти шукали нових способів грати разом. У лютому Джон Лорд, Ієн Пейс та Річі Блекмор вирішили зібрати гурт. До них долучилися басист Нік Сімпер і співак Род Еванс.',
   'Перші два альбоми мали успіх у США, а вдома гурт ще залишався в тіні. Влітку 1969-го Еванса й Сімпера змінили Ієн Ґіллан та Роджер Ґловер. Саме цей склад і зазначено ліворуч від тексту на конверті.',
   '24 вересня 1969 року в лондонському Альберт-голі гурт виконав концерт Лорда разом із Королівським філармонічним оркестром. Далі автор переходить до «In Rock» і пояснює, як у цій музиці сперечаються між собою голос Ґіллана, гітара Блекмора та орган Лорда.',
   'У добірці є записи 1970–1972 років. Сторону A завершує десятихвилинна «Child in Time», а сторону B — «Smoke on the Water». У тексті згадано пожежу в Монтре під час виступу Френка Заппи, з якої й почалася історія цієї пісні.'],
  en:['Gavrilov opens in Britain in 1968. The beat boom was receding and musicians were looking for new ways to play together. In February Jon Lord, Ian Paice and Ritchie Blackmore decided to form a band. Bassist Nick Simper and singer Rod Evans completed the line-up.',
   'The first two albums found an audience in America while the band remained little known at home. In the summer of 1969 Ian Gillan and Roger Glover replaced Evans and Simper. It is this second line-up that appears in the column to the left of the essay.',
   'On 24 September 1969 the band played Lord’s concerto with the Royal Philharmonic Orchestra at London’s Albert Hall. Turning to In Rock, the writer describes the contest between Gillan’s voice, Blackmore’s guitar and Lord’s organ.',
   'The selection spans 1970 to 1972. The ten-minute “Child in Time” closes side A. Side B ends with “Smoke on the Water”, which the writer traces back to the fire in Montreux during a Frank Zappa performance.']
 }),
 6473649:print(6473649,2,'cs',{uk:'Етикетки Supraphon · сторони A і B',en:'Supraphon labels · sides A and B'},{
  uk:['На стороні A під назвою «Halabala Rock’n Roll» у дужках надруковано оригінальну назву «Rock’n Roll Is King». Автори — J. Lynne та J. Teper. Співають Віктор Содома і студійний хор.',
   'На звороті в пісні «Moucha» («Муха», J. Helekal та J. Cenkl) до Содоми приєднуються Йозеф Мелен і дитячий студійний хор. Обидві пісні супроводжує гурт Gradace під керівництвом J. Kulich.'],
  en:['Under “Halabala Rock’n Roll” the label gives the original title in parentheses, “Rock’n Roll Is King”. It credits J. Lynne and J. Teper. Viktor Sodoma sings with a studio choir.',
   'On the reverse, Josef Melen and a children’s studio choir join Sodoma for “Moucha” (“The Fly”), credited to J. Helekal and J. Cenkl. Gradace plays on both sides under the direction of J. Kulich.']
 },{surface:'label',contentType:'credits',secondPath:'/gallery/6473649-4.jpg'}),
 9078769:print(9078769,2,'bg',{uk:'Етикетка',en:'Record label'},{
  uk:['На синій етикетці «Балкантон» гурт і альбом підписано кирилицею — «Дженезис» та «Абакаб». За заголовною піснею йдуть «Никакъв отговор» («Жодної відповіді»), «Аз и Сара Джейн» («Я і Сара Джейн») та «Пази го в тайна» («Тримай це в таємниці»). Платівку виготовили в Болгарії за ліцензією нідерландської Phonogram International.'],
  en:['The blue Balkanton label spells the band and album in Cyrillic as “Дженезис” and “Абакаб”. The title track is followed by “Никакъв отговор” (“No Reply at All”), “Аз и Сара Джейн” (“Me and Sarah Jane”) and “Пази го в тайна” (“Keep It Dark”). The record was made in Bulgaria under licence from Phonogram International in the Netherlands.']
 },{surface:'label',contentType:'credits'}),
 9385439:print(9385439,3,'en',{uk:'Зворот конверта',en:'Back sleeve'},{
  uk:['Перша сторона саундтреку повністю належить Bee Gees. Її завершує «Stayin’ Alive». На звороті Френк Сталлоне відкриває програму з «Far from Over», а закінчує дуетом із Синтією Роудс «I’m Never Gonna Give You Up». Під фотографією братів зазначено режисера стрічки Сильвестра Сталлоне.'],
  en:['The Bee Gees have the whole first side of the soundtrack, ending with “Stayin’ Alive”. Frank Stallone opens the other side with “Far from Over” and closes it with Cynthia Rhodes on “I’m Never Gonna Give You Up”. The film credits beneath the brothers’ portrait name Sylvester Stallone as director.']
 },{contentType:'credits'}),
 9466012:print(9466012,2,'cs',{uk:'Етикетки Supraphon · сторони A і B',en:'Supraphon labels · sides A and B'},{
  uk:['На першій етикетці назва «Katapult» трапляється двічі. Великими літерами набрано назву пісні, а під нею — назву самого гурту. На звороті — «Blues». Для обох пісень зазначено тих самих авторів, O. Říha та L. Vostárek.'],
  en:['“Katapult” appears twice on the first label. The capitals give the song title, the smaller line beneath it the name of the band. The reverse carries “Blues”. Both songs are credited to O. Říha and L. Vostárek.']
 },{surface:'label',contentType:'credits',secondPath:'/gallery/9466012-4.jpg'}),
 10559999:print(10559999,2,'cs',{uk:'Етикетки Supraphon · сторони A і B',en:'Supraphon labels · sides A and B'},{
  uk:['«Už dávno dal jsem ti klíč» («Я давно дав тобі ключ») — чеська версія «Some Broken Hearts Never Mend». На етикетці вказані S. Goodman та E. Krečmar. Карел Ґотт співає з хором.',
   'На другій стороні звучить «Vítr v zádech mám» («Вітер дме мені в спину») авторів L. Štaidl та M. Bukovič. З Ґоттом співають Bezinky і хор. На обох сторонах грає оркестр Ладіслава Штайдла.'],
  en:['“Už dávno dal jsem ti klíč” (“I Gave You the Key Long Ago”) is the Czech version of “Some Broken Hearts Never Mend”. The label credits S. Goodman and E. Krečmar. Karel Gott sings with a choir.',
   'On the reverse, Bezinky and the choir join Gott for “Vítr v zádech mám” (“The Wind Is at My Back”), credited to L. Štaidl and M. Bukovič. Ladislav Štaidl’s orchestra plays on both sides.']
 },{surface:'label',contentType:'credits',secondPath:'/gallery/10559999-4.jpg'}),
 13289122:print(13289122,2,'nl',{uk:'Зворот конверта',en:'Back sleeve'},{
  uk:['Нідерландські заголовки «Kant 1» та «Kant 2» означають першу й другу сторони. Перша містить шість пісень і починається з «Comment ça va», друга — п’ять і починається з «Je suis, tu es». Поруч із треклистом вказано, що болгарський «Балкантон» отримав ліцензію на оригінальні записи EMI Records Holland 1983 року.'],
  en:['The Dutch headings “Kant 1” and “Kant 2” mark the two sides. Six songs begin with “Comment ça va” on the first, five with “Je suis, tu es” on the second. Beside the track listing the sleeve identifies the 1983 EMI Records Holland recordings and the Bulgarian licensee, Balkanton.']
 },{contentType:'credits'}),
 13311626:print(13311626,1,'en',{uk:'Зворот конверта',en:'Back sleeve'},{
  uk:['Щоб прочитати другу половину тексту під гральною картою, конверт треба перевернути догори дриґом. Тут зазначено, що Алан Парсонс продюсував запис і працював за пультом, а співавтор пісень Ерік Вулфсон грав на клавішних.',
   'Ендрю Пауелл аранжував оркестрові партії й диригував. Серед виконавців — оркестр Мюнхенської камерної опери, Девід Пейтон на басу, Стюарт Елліотт на ударних та Ієн Бернсон на акустичній і електричній гітарах.'],
  en:['Turn the sleeve upside down to read the credits beneath the playing card. Alan Parsons produced and engineered the recording. His songwriting partner Eric Woolfson played keyboards.',
   'Andrew Powell arranged and conducted the orchestral parts. The players include the Orchestra of the Munich Chamber Opera, David Paton on bass, Stuart Elliott on drums and percussion and Ian Bairnson on acoustic and electric guitars.']
 },{contentType:'credits'}),
 14640861:print(14640861,4,'en',{uk:'Етикетка',en:'Record label'},{
  uk:['Під кожною з шести назв на першій стороні стоїть одне прізвище — Вотерс. Унизу, на межі темного тла й білої цегли, розміщені спільні вихідні дані. Продюсери — Девід Ґілмор, Боб Езрін і Роджер Вотерс. Співпродюсер і звукорежисер — Джеймс Ґатрі.'],
  en:['One surname appears beneath each of the six titles on side one, Waters. The collective credits sit along the line where the dark blue meets the white bricks. David Gilmour, Bob Ezrin and Roger Waters produced the record. James Guthrie co-produced and engineered it.']
 },{surface:'label',contentType:'credits'}),
 17722393:print(17722393,1,'it',{uk:'Зворот конверта',en:'Back sleeve'},{
  uk:['Під знімком гурту біля трейлера надруковано по чотири назви на кожну сторону. «Zitti e buoni» («Тихо й сумирно») відкриває першу, а «I Wanna Be Your Slave» її завершує. Друга починається з «In nome del padre» («В ім’я батька») і закінчується «Vent’anni» («Двадцять років»).'],
  en:['Under the photograph of the band by a trailer, four titles appear on each side. “Zitti e buoni” (“Quiet and well-behaved”) opens side A and “I Wanna Be Your Slave” closes it. Side B runs from “In nome del padre” (“In the Name of the Father”) to “Vent’anni” (“Twenty Years”).']
 },{contentType:'tracklist'}),
 27536568:print(27536568,3,'en',{uk:'Зворот конверта',en:'Back sleeve'},{
  uk:['На звороті під панорамою міста треки пронумеровано наскрізно. Шоста пісня «Do You Love Me Yet?» завершує першу сторону. На другій відлік продовжує «Members Only», а замикає програму одинадцятий трек «Pop the Balloon».'],
  en:['Beneath the city panorama the numbers run straight across the two sides. Track six, “Do You Love Me Yet?”, closes the first side. The second picks up the count with “Members Only” and ends with track eleven, “Pop the Balloon”.']
 },{contentType:'tracklist'}),
 28537558:print(28537558,4,'en',{uk:'Зворот конверта',en:'Back sleeve'},{
  uk:['Біла лінія ділить дванадцять пісень навпіл. «No. 1 Party Anthem» стоїть просто над нею, а «Mad Sounds» починає другу сторону. Під останньою назвою, «I Wanna Be Yours», зазначено лейбл Domino та місце виготовлення — Європейський Союз.'],
  en:['A white rule splits the twelve songs into equal halves. “No. 1 Party Anthem” sits just above it and “Mad Sounds” opens the second side. Beneath the last title, “I Wanna Be Yours”, the sleeve identifies Domino as the label and the European Union as the place of manufacture.']
 },{contentType:'tracklist'}),
 34906838:print(34906838,0,'ja',{uk:'Японська смуга обі · Project Re:Vinyl',en:'Japanese obi strip · Project Re:Vinyl'},{
  uk:['Джаз, рок і ф’южн тут легко переступають межі жанрів. Мелодійний, бурхливий ґрув. Цей новаторський звук, народжений 1980 року, і тепер звучить напрочуд свіжо.',
   'Унизу рожевої смуги зазначено колір платівки — прозорий небесно-блакитний.'],
  en:['A groove that slips easily across jazz, rock and fusion, at once mellow and stormy. Born in 1980, this forward-looking sound still feels remarkably fresh today.',
   'The foot of the pink strip identifies the pressing as clear sky blue vinyl.']
 },{kind:'excerpt'}),
 35396587:print(35396587,6,'en',{uk:'Вкладка',en:'Insert'},{
  uk:['Червона вкладка — театральна програмка на десять сцен. У першій, «Agnus Dei», Ебіґейл Морріс грає пастушку, а Крістофер — ягня. У «Second Best» Емілі Робертс стає ангелом помсти.',
   'У п’ятій сцені, «Rifle», Ліззі Мейленд і Джорджія Дейвіс — ляльководки. У «I Hold Your Anger» Аврора Нішевіч грає Бабу Роґу. На фінальну «Inferno» усі п’ятеро виходять як танцівниці.'],
  en:['The red insert is a theatre programme in ten scenes. In the first, “Agnus Dei”, Abigail Morris plays the shepherdess and Christopher the lamb. Emily Roberts appears as the avenging angel in “Second Best”.',
   'In scene five, “Rifle”, Lizzie Mayland and Georgia Davies are the puppeteers. Aurora Nishevci plays Baba Roga in “I Hold Your Anger”. All five return as dancers for the finale, “Inferno”.']
 },{surface:'insert',contentType:'credits'}),
};
