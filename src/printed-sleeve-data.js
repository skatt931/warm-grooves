// Pressing-specific source locations. Long-form text lives in readings/.
// sourcePath anchors each entry to that photograph independently of gallery ordering.
function print(id,galleryIndex,sourceLanguage,credit,text,details={}){
 return {galleryIndex,sourcePath:'/gallery/'+id+'-'+(galleryIndex+1)+'.jpg',sourceLanguage,credit,text,...details};
}

export const printedSleeves={
 32903040:{
  galleryIndex:0,
  sourcePath:"/covers/59.jpg",
  sourceLanguage:"en",
  credit:{"uk": "Червона смуга на обкладинці видання Target", "en": "Red strip on the Target edition"},
  surface:"band"
 },
 1880076:{
  galleryIndex:1,
  sourcePath:"/gallery/1880076-2.jpg",
  sourceLanguage:"cs",
  credit:{"uk": "Нотатка зі звороту конверта · Stanislav Titzl", "en": "Notes on the back of the sleeve · Stanislav Titzl"},
  author:"Stanislav Titzl"
 },
 5581620:{
  galleryIndex:1,
  sourcePath:"/gallery/5581620-2.jpg",
  sourceLanguage:"sk",
  credit:{"uk": "Нотатка зі звороту конверта · Ľubomír Dorůžka", "en": "Notes on the back of the sleeve · Ľubomír Dorůžka"},
  author:"Ľubomír Dorůžka"
 },
 13980605:{
  galleryIndex:1,
  sourcePath:"/gallery/13980605-2.jpg",
  sourceLanguage:"cs",
  credit:{"uk": "Нотатка зі звороту конверта · Ivan Englich", "en": "Notes on the back of the sleeve · Ivan Englich"},
  author:"Ivan Englich"
 },
 2137428:{
  galleryIndex:1,
  sourcePath:"/gallery/2137428-2.jpg",
  sourceLanguage:"en",
  credit:{"uk": "Нотатка зі звороту конверта · Mirek Černý", "en": "Notes on the back of the sleeve · Mirek Černý"},
  author:"Mirek Černý"
 },
 3397212:{
  author:"Jiří Černý · 1981",
  galleryIndex:1,
  sourcePath:"/gallery/3397212-2.jpg",
  sourceLanguage:"cs",
  credit:{"uk": "Нотатка зі звороту конверта", "en": "Notes on the back of the sleeve"}
 },
 2696919:{
  galleryIndex:1,
  sourcePath:"/gallery/2696919-2.jpg",
  sourceLanguage:"cs",
  credit:{"uk": "Нотатка зі звороту конверта · Alexander Goldscheider", "en": "Notes on the back of the sleeve · Alexander Goldscheider"},
  author:"Alexander Goldscheider"
 },
 3615256:{
  galleryIndex:1,
  sourcePath:"/gallery/3615256-2.jpg",
  sourceLanguage:"cs",
  credit:{"uk": "Нотатка зі звороту конверта · Lubomír Dorůžka", "en": "Notes on the back of the sleeve · Lubomír Dorůžka"},
  author:"Lubomír Dorůžka"
 },
 5041027:{
  galleryIndex:1,
  sourcePath:"/gallery/5041027-2.jpg",
  sourceLanguage:"cs",
  credit:{"uk": "Нотатка зі звороту конверта · Miloš Pokora · 1976", "en": "Notes on the back of the sleeve · Miloš Pokora · 1976"},
  author:"Miloš Pokora · 1976",
 },
 3765228:{
  galleryIndex:1,
  sourcePath:"/gallery/3765228-2.jpg",
  sourceLanguage:"cs",
  credit:{"uk": "Нотатка зі звороту конверта · Jaromír Tůma", "en": "Notes on the back of the sleeve · Jaromír Tůma"},
  author:"Jaromír Tůma"
 },
 943336:{
  galleryIndex:1,
  sourcePath:"/gallery/943336-2.jpg",
  sourceLanguage:"en",
  credit:{"uk": "Нотатка зі звороту конверта", "en": "Notes on the back of the sleeve"}
 },
 2916376:{
  galleryIndex:5,
  sourcePath:"/gallery/2916376-6.jpg",
  sourceLanguage:"cs",
  surface:"insert",
  author:"Jaromír Tůma",
  credit:{"uk": "Друкована вкладка · Jaromír Tůma", "en": "Printed insert · Jaromír Tůma"}
 },
 4527412:{
  galleryIndex:5,
  sourcePath:"/gallery/4527412-6.jpg",
  sourceLanguage:"en",
  surface:"insert",
  credit:{"uk": "Друкована сторінка з біографічними нотатками й кредитами", "en": "Printed page with biographies and credits"}
 },
 444014:{
  galleryIndex:1,
  sourcePath:"/gallery/444014-2.jpg",
  sourceLanguage:"de",
  credit:{"uk": "Нотатка зі звороту конверта · Rainer Bratfisch", "en": "Notes on the back of the sleeve · Rainer Bratfisch"},
  author:"Rainer Bratfisch"
 },
 27035835:{
  galleryIndex:5,
  sourcePath:"/gallery/27035835-6.jpg",
  sourceLanguage:"cs",
  author:"Ondřej Jurásek",
  credit:{"uk": "Друкована вкладка «Návraty Karla Kryla» · Ondřej Jurásek", "en": "Printed “Návraty Karla Kryla” insert · Ondřej Jurásek"}
 },
 37966632:{
  galleryIndex:6,
  sourcePath:"/gallery/37966632-7.jpg",
  sourceLanguage:"uk",
  credit:{"uk": "Нотатка зі звороту конверта", "en": "Notes on the back of the sleeve"}
 },
 5515083:{
  galleryIndex:4,
  sourcePath:"/gallery/5515083-5.jpg",
  sourceLanguage:"en",
  credit:{"uk": "Друкована сторінка з хронологією Едґара Аллана По", "en": "Printed page with an Edgar Allan Poe chronology"}
 },
 773190:{
  galleryIndex:2,
  sourcePath:"/gallery/773190-3.jpg",
  sourceLanguage:"en",
  surface:"insert",
  credit:{"uk": "Внутрішня сторінка розвороту: вступ до альбому й вихідні дані", "en": "Inside the gatefold: the printed introduction and credits"}
 },
 8250317:{
  galleryIndex:1,
  sourcePath:"/gallery/8250317-2.jpg",
  sourceLanguage:"cs",
  credit:{"uk": "Нотатка зі звороту конверта · Jiří Černý", "en": "Notes on the back of the sleeve · Jiří Černý"},
  author:"Jiří Černý"
 },
 3925223:{
  galleryIndex:4,
  sourcePath:"/gallery/3925223-5.jpg",
  sourceLanguage:"cs",
  credit:{"uk": "Чеська вкладка Supraphon", "en": "Czech Supraphon insert"},
  surface:"insert",
  author:"Petr Dorůžka · 1978"
 },
 2012409:{
  galleryIndex:1,
  sourcePath:"/gallery/2012409-2.jpg",
  sourceLanguage:"cs",
  credit:{"uk": "Нотатка зі звороту конверта", "en": "Notes on the back of the sleeve"},
  author:"Miloš Skalka · 1987"
 },
 23512070:{
  galleryIndex:1,
  sourcePath:"/gallery/23512070-2.jpg",
  sourceLanguage:"en",
  credit:{"uk": "Нотатка зі звороту конверта · Brian Morton", "en": "Notes on the back of the sleeve · Brian Morton"},
  author:"Brian Morton · Penguin Guide to Jazz"
 },
 4492798:{
  galleryIndex:2,
  sourcePath:"/gallery/4492798-3.jpg",
  sourceLanguage:"en",
  credit:{"uk": "Зворот із передруком оригінальних нотаток Capitol (без підпису)", "en": "Back sleeve reprinting the original unsigned Capitol notes"}
 },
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
 380174:{
  galleryIndex:5,
  sourcePath:"/gallery/380174-6.jpg",
  sourceLanguage:"ru",
  credit:{"uk": "Текст Д. Ухова на розвороті", "en": "Gatefold essay by D. Ukhov"},
  secondPath:"/gallery/380174-7.jpg"
 },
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
  uk:['RTB · 2221632 · Стерео · SOKOJ · 33 об/хв · Виготовлено в Югославії.', 'На етикетці надруковано імена авторів. A1 — M. C. Freedman, A2 — B. Haley, A. Keefer, C. Cafra, M. Gabler, A3 — Mable Godwin, A4 — Grafton, Keene, Bagby, A5 — Bill Haley.', 'Сторону A відкриває «Rock Around the Clock», а завершує власна пісня Білла Гейлі «Rock-a-Beatin’ Boogie». П’ять записів видано в Югославії за ліцензією шведської Sonet Records. Рецензент — Светолік Яковлєвич, головний редактор — Станко Терзич.'],
  en:['RTB · 2221632 · Stereo · SOKOJ · 33 rpm · Made in Yugoslavia.', 'Songwriters as printed on the label. A1 — M. C. Freedman, A2 — B. Haley, A. Keefer, C. Cafra, M. Gabler, A3 — Mable Godwin, A4 — Grafton, Keene, Bagby, A5 — Bill Haley.', 'Side A runs from “Rock Around the Clock” to Bill Haley’s own “Rock-a-Beatin’ Boogie”. The five recordings were pressed in Yugoslavia under licence from Sonet Records of Sweden. The label names Svetolik Jakovljević as reviewer and Stanko Terzić as editor-in-chief.']
 },{surface:'label',contentType:'credits'}),
 3114789:print(3114789,2,'en',{uk:'Етикетка',en:'Record label'},{
  uk:['На етикетці CBS перед тривалістю кожної з п’яти пісень першої сторони вказано ще один час. Для «3/4 Time» Тоні Джо Вайта надруковано 0:18 і 4:20, для заголовної пісні Дж. Саллінса — 0:14 і 3:07. На зовнішньому обідку зазначено, що видання виготовлено в Югославії.'],
  en:['The CBS label gives two timings for each of the five tracks on the first side. Tony Joe White’s “3/4 Time” carries 0:18 and 4:20, followed by J. Sullins’ title song at 0:14 and 3:07. The manufacturing credit runs around the outer rim and places this pressing in Yugoslavia.']
 },{surface:'label',contentType:'credits'}),
 3142912:print(3142912,2,'en',{uk:'Етикетка',en:'Record label'},{
  uk:['Під логотипом Philips кожному номеру першої сторони відповідає окремий рік. Найраніший серед надрукованих — 1955 біля «Thirty Days», найпізніший — 1964 біля «Nadine». Унизу вказано походження записів — Chess. Рецензентом видання був С. Яковлєвич, головним редактором — С. Терзич.'],
  en:['Beneath the Philips logo a separate year is keyed to each track on side one. The earliest printed here is 1955 for “Thirty Days”, the latest 1964 for “Nadine”. The label identifies Chess as the source of the recordings and names S. Jakovljević as reviewer and S. Terzić as editor-in-chief.']
 },{surface:'label',contentType:'credits'}),
 6236802:{
  galleryIndex:1,
  sourcePath:"/gallery/6236802-2.jpg",
  sourceLanguage:"ru",
  credit:{"uk": "Текст Андрія Гаврилова на звороті конверта «Мелодії»", "en": "Andrei Gavrilov’s back-sleeve essay for Melodiya"}
 },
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
 34906838:{
  galleryIndex:0,
  sourcePath:"/gallery/34906838-1.jpg",
  sourceLanguage:"ja",
  credit:{"uk": "Японська смуга обі · Project Re:Vinyl", "en": "Japanese obi strip · Project Re:Vinyl"},
  surface:"band"
 },
 35396587:print(35396587,6,'en',{uk:'Програма вистав',cs:'Program představení',en:'Cast list'},{
    "en": [
      "Programme des représentations · From the Pyre · Répertoire des représentations",
      "Scene 1 · Agnus Dei — Shepherdess: Abigail Morris. Lamb: Christopher.",
      "Scene 2 · Count the Ways — Player 1: Emily Roberts. Player 2: Lizzie Mayland. Player 3: Abigail Morris.",
      "Scene 3 · Second Best — Avenging Angel: Emily Roberts.",
      "Scene 4 · This Is the Killer Speaking — Outlaw 1: Abigail Morris. Outlaw 2: Lizzie Mayland.",
      "Scene 5 · Rifle — Puppeteer 1: Lizzie Mayland. Puppeteer 2: Georgia Davies.",
      "Scene 6 · Woman Is a Tree — Woman 1: Aurora Nishevci. Woman 2: Emily Roberts.",
      "Scene 7 · I Hold Your Anger — Baba Roga: Aurora Nishevci.",
      "Scene 8 · Sail Away — Sailor: Georgia Davies.",
      "Scene 9 · The Scythe — Lover 1: Georgia Davies. Lover 2: Aurora Nishevci.",
      "Scene 10 · Inferno — Dancer 1: Abigail Morris. Dancer 2: Emily Roberts. Dancer 3: Lizzie Mayland. Dancer 4: Aurora Nishevci. Dancer 5: Georgia Davies."
    ],
    "uk": [
      "Програма вистав · From the Pyre · Репертуар",
      "Сцена 1 · Agnus Dei — Пастушка: Ебіґейл Морріс. Ягня: Крістофер.",
      "Сцена 2 · Count the Ways — Гравчиня 1: Емілі Робертс. Гравчиня 2: Ліззі Мейленд. Гравчиня 3: Ебіґейл Морріс.",
      "Сцена 3 · Second Best — Ангел помсти: Емілі Робертс.",
      "Сцена 4 · This Is the Killer Speaking — Розбійниця 1: Ебіґейл Морріс. Розбійниця 2: Ліззі Мейленд.",
      "Сцена 5 · Rifle — Ляльководка 1: Ліззі Мейленд. Ляльководка 2: Джорджія Дейвіс.",
      "Сцена 6 · Woman Is a Tree — Жінка 1: Аврора Нішевчі. Жінка 2: Емілі Робертс.",
      "Сцена 7 · I Hold Your Anger — Баба Роґа: Аврора Нішевчі.",
      "Сцена 8 · Sail Away — Морячка: Джорджія Дейвіс.",
      "Сцена 9 · The Scythe — Коханка 1: Джорджія Дейвіс. Коханка 2: Аврора Нішевчі.",
      "Сцена 10 · Inferno — Танцівниця 1: Ебіґейл Морріс. Танцівниця 2: Емілі Робертс. Танцівниця 3: Ліззі Мейленд. Танцівниця 4: Аврора Нішевчі. Танцівниця 5: Джорджія Дейвіс."
    ],
    "cs": [
      "Program představení · From the Pyre · Repertoár",
      "Scéna 1 · Agnus Dei — Pastýřka: Abigail Morris. Jehně: Christopher.",
      "Scéna 2 · Count the Ways — Hráčka 1: Emily Roberts. Hráčka 2: Lizzie Mayland. Hráčka 3: Abigail Morris.",
      "Scéna 3 · Second Best — Anděl pomsty: Emily Roberts.",
      "Scéna 4 · This Is the Killer Speaking — Psankyně 1: Abigail Morris. Psankyně 2: Lizzie Mayland.",
      "Scéna 5 · Rifle — Loutkářka 1: Lizzie Mayland. Loutkářka 2: Georgia Davies.",
      "Scéna 6 · Woman Is a Tree — Žena 1: Aurora Nishevci. Žena 2: Emily Roberts.",
      "Scéna 7 · I Hold Your Anger — Baba Roga: Aurora Nishevci.",
      "Scéna 8 · Sail Away — Námořnice: Georgia Davies.",
      "Scéna 9 · The Scythe — Milenka 1: Georgia Davies. Milenka 2: Aurora Nishevci.",
      "Scéna 10 · Inferno — Tanečnice 1: Abigail Morris. Tanečnice 2: Emily Roberts. Tanečnice 3: Lizzie Mayland. Tanečnice 4: Aurora Nishevci. Tanečnice 5: Georgia Davies."
    ]
  },{surface:'insert',contentType:'credits'})
};
