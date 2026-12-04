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
 1880076:{
  ...back(1880076,'cs','Stanislav Titz',{
   uk:['У тексті на звороті згадано, що 1933 року Голідей записала свою першу платівку, «Your Mother’s Son-in-Law», з оркестром Бенні Ґудмена. Поряд із портретом надруковано чеські назви пісень, а біля складу музикантів є окрема примітка про заміну барабанщика.','Тітц звертає увагу на те, як Голідей змінює знайомі мелодії: ритмом фраз, ковзанням між нотами й вібрато наприкінці рядків. Він також називає саксофоніста Лестера Янґа автором її прізвиська Lady Day.'],
   en:['The back-sleeve essay recalls Holiday making her first record, “Your Mother’s Son-in-Law”, with Benny Goodman’s orchestra in 1933. The Czech song titles appear next to her portrait, and a footnote to the personnel identifies the change of drummer.','Titz draws attention to how Holiday reshapes a familiar song: with the rhythm of her phrases, slides between notes and vibrato at the ends of lines. He also credits saxophonist Lester Young with giving her the nickname Lady Day.']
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
  uk:['Вкладка веде від ранніх Pink Floyd із Сідом Барреттом до гурту, що записав «The Dark Side of the Moon». Автор згадує, що на ранніх концертах імпровізація й світлові ефекти були частиною спільного задуму, а після Барретта Девід Ґілмор привніс у музику інший гітарний голос.'],
  en:['The insert traces Pink Floyd from their early days with Syd Barrett to the group that made The Dark Side of the Moon. It recalls early concerts in which improvisation and lighting belonged to the same performance, before David Gilmour brought a different guitar voice to the band.']
 },{surface:'insert'}),
 2012409:back(2012409,'cs',null,{
  uk:['Чеський текст проводить Мадонну від танців і нью-йоркських клубів до дебютного альбому, «Like a Virgin» і «True Blue». Для останнього відзначено її спільну продюсерську роботу з Петом Леонардом і Стівеном Бреєм. З обох боків нарису надруковано чеські назви пісень.', 'Ці назви на обкладинці іноді тлумачать, а не буквально перекладають: «True Blue» тут означає «Opravdu smutná» («Справді сумна»), а «La Isla Bonita» подано як «Dobrý ostrov» («Добрий острів»). Для «Live to Tell» використали розгорнуту назву «Chci žít, abych mohla vyprávět» («Хочу жити, щоб могла розповісти»).'],
  en:['The Czech essay follows Madonna from dance and New York clubs through her debut, Like a Virgin and True Blue. For the latter, it highlights her production work with Pat Leonard and Stephen Bray. The track lists on either side give Czech titles.', 'Some of those lines interpret rather than literally translate: “True Blue” becomes “Opravdu smutná” (really sad), and “La Isla Bonita” is printed as “Dobrý ostrov” (good island). “Live to Tell” gets the fuller “Chci žít, abych mohla vyprávět” (I want to live so I can tell).']
 }),
 23512070:back(23512070,'en','Brian Morton',{
  uk:['Мортон згадує ранній задум записати альбом пісень про мандри й розповідає, як у Capitol перетнулися цей задум і аранжування Біллі Мея. У нотатці описано його яскраву манеру оркестрування; вона й надає різним музичним зупинкам відчуття однієї подорожі.'],
  en:['Morton recalls the early idea for a record of songs about travel and how it met Billy May’s arrangements at Capitol. The note describes May’s vivid orchestral style, which helps make the different musical stops feel like one journey.']
 }),
 4492798:print(4492798,2,'en',{uk:'Зворот із передруком оригінальних нотаток Capitol (без підпису)',en:'Back sleeve reprinting the original unsigned Capitol notes'},{
  uk:['У передрукованій нотатці студія вночі відчувається інакше: після робочого дня музиканти розходяться, але залишаються ті, кому потрібна тиша й увага до кожної фрази. Автор згадує, як Сінатра записував шістнадцять пісень за п’ять нічних сесій, і змальовує останню ноту, що стихає в темній кімнаті.'],
  en:['The reprinted original note describes a recording studio that feels different at night: the working day gives way to the quiet in which each phrase can be heard. It recalls Sinatra recording sixteen songs over five night sessions and ends with the last note fading in a dark room.']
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

};
