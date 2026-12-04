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
export const printedSleeves={
 1880076:{
  ...back(1880076,'cs','Stanislav Titz',{
   uk:['У тексті на звороті згадано, що 1933 року Голідей записала свою першу платівку, «Your Mother’s Son-in-Law», з оркестром Бенні Ґудмена. Поряд із портретом надруковано чеські назви пісень, а біля складу музикантів є окрема примітка про заміну барабанщика.'],
   en:['The back-sleeve essay recalls Holiday making her first record, “Your Mother’s Son-in-Law”, with Benny Goodman’s orchestra in 1933. The Czech song titles appear next to her portrait, and a footnote to the personnel identifies the change of drummer.']
  }),
  excerpt:{uk:'Той самий склад, лише за барабанами Дж. К. Герд замінив Елвіна Столлера.',en:'Same line-up, except that J. C. Heard replaced Alvin Stoller on drums.'}
 },
 5581620:back(5581620,'sk','Ľubomír Dorůžka',{
  uk:['Автор нотатки пояснює, що Міллер шукав упізнаване звучання для танцювального оркестру. Його знахідкою став тембр кларнета поверх саксофонів; характерні фрази й точні аранжування закріпили цю відмінність.'],
  en:['The notes describe Miller looking for a recognisable sound for his dance orchestra. The discovery was the colour of a clarinet over the saxophones; distinctive phrases and carefully rehearsed arrangements reinforced it.']
 }),
 13980605:back(13980605,'cs','Ivan Englich',{
  uk:['Енґліх згадує, що під час празьких гастролей Армстронґ слухав місцевих музикантів на джем-сейшні в «Семафорі», а потім сам долучився. Для цієї платівки укладач скористався записом Чехословацького радіо з «Люцерни» й зауважив, що сам Армстронґ міг зберігати у своєму архіві якісніший запис.'],
  en:['Englich recalls Armstrong listening to local players at a jam session at Semafor during his Prague visit, then joining in himself. For the LP, the compiler used Czechoslovak Radio’s recording from Lucerna, noting that Armstrong might have kept a better copy in his own archive.']
 }),
 2137428:back(2137428,'en','Mirek Černý',{
  uk:['Черний пише, що Кеш розпізнається одразу, навіть коли співає матеріал, який виконували й інші. Його цікавить не лише репертуар: у нотатці він виділяє стриманий голос і гумор Кеша, а саму фразу, якою співак представився на концерті, залишає наостанок.'],
  en:['Černý argues that Cash is recognisable even when he sings material others have performed. Rather than dwelling only on the repertoire, he points to Cash’s understated delivery and humour, saving the singer’s own familiar stage greeting for the end.']
 }),
 3397212:back(3397212,'cs',null,{
  uk:['Автор згадує, що 1962 року Карел Мареш почув Ольмерову в кав’ярні й привів її до театру «Семафор». Цю платівку автор виокремлює за звучання сучасного біґ-бенду: майже весь репертуар аранжував Міхал Коцаб, а тексти, які написав Йозеф Новотний, автор виділяє окремо.'],
  en:['The notes recall that Karel Mareš heard Olmerová in a café in 1962 and brought her to the Semafor theatre. What sets this LP apart for the writer is the sound of a modern big band: Michael Kocáb arranged almost the entire programme, and the essay singles out Josef Novotný’s lyrics.']
 }),
 2696919:back(2696919,'cs','Alexander Goldscheider',{
  uk:['Ґолдшайдер розбирає довгу заголовну композицію Yes як єдине ціле, а не як набір номерів. Між початковим блоком і поверненням теми він виділяє спокійніший третій розділ «Stoupám, klesám» («I Get Up I Get Down»), де голоси й клавішні змінюють фактуру.'],
  en:['Goldscheider reads the long Yes title suite as a whole rather than a string of separate numbers. Between the opening material and the return of its theme, he points to the quieter third section, “Stoupám, klesám” (“I Get Up I Get Down”), where voices and keyboards change the texture.']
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
  uk:['Тума пов’язує назву «Ghost in the Machine» з книжкою Артура Кестлера й переказує, як Стінґ відштовхнувся від її ідей, коли писав пісні. Він також називає Монсеррат місцем запису основної частини альбому, окремо згадуючи «Every Little Thing She Does Is Magic».'],
  en:['Tůma connects “Ghost in the Machine” with Arthur Koestler’s book and describes how its ideas fed into Sting’s writing. He also identifies Montserrat as the place where most of the album was recorded, treating “Every Little Thing She Does Is Magic” as the exception.']
 }),
 943336:back(943336,'en',null,{
  uk:['На конверті кожна пісня має власну коротку примітку. Автор згадує, як мотив Клода Дебюссі став «My Reverie» в адаптації Ларрі Клінтона, а Міллер записав її з вокалом Рея Еберлі. Окремо виділено «Runnin’ Wild»: швидкий номер служить прикладом точності оркестру.'],
  en:['The sleeve gives each track a short note of its own. It traces “My Reverie” from a Claude Debussy melody through Larry Clinton’s adaptation to Miller’s recording with Ray Eberle. “Runnin’ Wild” is singled out as a fast number that shows the orchestra’s precision.']
 }),
 2916376:{
  galleryIndex:5,sourcePath:'/gallery/2916376-6.jpg',sourceLanguage:'cs',kind:'summary',author:'Jaromír Tůma',
  credit:{uk:'Друкована вкладка · Jaromír Tůma',en:'Printed insert · Jaromír Tůma'},
  text:{
   uk:['Тума веде від чехословацького видання «Na samém kraji útesu» до гурту, який після перерви повернувся з 90125. У центрі нової історії Тревор Рабін і Тревор Горн: перший прийшов із гітарою та піснями, другий після Buggles і короткого періоду в Yes повернувся вже як продюсер.'],
   en:['Tůma follows the band from the earlier Czechoslovak issue of Close to the Edge to its comeback with 90125. Two Trevors drive the new chapter: Rabin arrives with guitar and songs, and Horn, formerly of the Buggles and briefly of Yes, returns as producer.']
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
  galleryIndex:2,sourcePath:'/gallery/773190-3.jpg',sourceLanguage:'en',kind:'summary',
  credit:{uk:'Друкована сторінка з портретом і кредитами запису',en:'Printed portrait and recording credits'},
  text:{
   uk:['Поряд із портретом коротко викладено задум альбому: люди винаходять машини, а ті зрештою загрожують їхньому пануванню. Унизу окремо зазначено, хто працював із Projectron і вокодером: Ерік Вулфсон та Алан Парсонс. Запис і зведення в Abbey Road датовані груднем 1976-го — березнем 1977-го.'],
   en:['The print next to the portrait sets up the album’s premise: the humans invent machines, which eventually threaten their dominance. The credits identify Eric Woolfson and Alan Parsons on Projectron and vocoder, and date the Abbey Road recording and mixing to December 1976 through March 1977.']
  }
 },
};
