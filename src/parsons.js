// Biographies and recording information on the illustrated credits page of T539.
export const parsons={
 en:[
  'Alan Parsons has had the kind of career in the music business that reads like a fairy tale. The first album he was involved with as assistant engineer was “Abbey Road” by The Beatles. After they split up, he went on to engineer Paul McCartney’s Wings albums such as “Wildlife” and “Red Rose Speedway” and the singles “Hi Hi Hi” and “C Moon”.',
  'Other artists he has worked with include The Hollies with whom he made five LPs and the singles “He Ain’t Heavy, He’s My Brother” and “The Air That I Breathe”. But the group that provided the greatest scope for his inventive style of engineering was Pink Floyd, and his contribution to the legendary “Dark Side Of The Moon” earned him a Grammy nomination.',
  'The next step for Alan was, quite logically, to become a producer, and he enjoyed almost immediate success with Steve Harley and Cockney Rebel’s “Psychomodo” and “Best Years Of Our Lives” albums and singles “Judy Teen”, “Mr. Soft” and “Come Up and See Me, Make Me Smile”. His Pilot single “Magic” reached the top five in the USA, the follow-up “January” was a British number one and is currently in the US charts. Alan received a further two engineering awards from the New Musical Express in consecutive years for two of these recordings.',
  'Next came the Al Stewart album “Modern Times” and the “Ambrosia” album including “Holding On To Yesterday” — it was this album that earned Alan his second Grammy nomination. His production of John Miles’ single “High Fly”, already successful in the UK, is climbing the US charts, and he produced The Hollies’ new single “Boulder To Birmingham”.',
  'Eric Woolfson can be described as the architect of The Project. It was his appreciation of Poe which led him to suggest to Alan Parsons that the timeless works of this extraordinary man could be re-interpreted through the rock medium as a concept album. Eric wrote the album with Alan, and actively collaborated in its making as Executive Producer.',
  'Andrew Powell is an arranger and conductor who can justly claim to have experienced all aspects of contemporary music. A graduate in music of King’s College, Cambridge, he has worked with artists ranging from Stockhausen, Boulez and Ligeti, to Donovan, Leo Sayer, The Hollies, Al Stewart, Humble Pie and John Miles. Perhaps Andrew’s main contribution to the album is contained in “The Fall Of The House Of Usher” of which he is a co-writer in addition to arranging and conducting the orchestra and choirs which dominate the work.'
 ],
 uk:[
  'Кар’єра Алана Парсонса в музичному світі читається як казка. Першим альбомом, над яким він працював асистентом звукорежисера, був Abbey Road гурту The Beatles. Після їхнього розпаду він став звукорежисером таких альбомів Wings Пола Маккартні, як Wildlife і Red Rose Speedway, а також синглів Hi Hi Hi та C Moon.',
  'Серед інших виконавців, із якими він працював, — The Hollies. Разом вони записали п’ять платівок і сингли He Ain’t Heavy, He’s My Brother та The Air That I Breathe. Та найбільший простір для винахідливості Алана як звукорежисера відкрили Pink Floyd. За внесок у легендарний Dark Side of the Moon його номінували на «Ґреммі».',
  'Цілком закономірним наступним кроком для Алана стало продюсування. Успіх прийшов майже відразу з альбомами Psychomodo і Best Years of Our Lives Стіва Гарлі й Cockney Rebel та синглами Judy Teen, Mr. Soft і Come Up and See Me, Make Me Smile. Його сингл Magic із гуртом Pilot потрапив до першої п’ятірки у США. Наступний, January, очолив британський хіт-парад і тепер увійшов до американського. За два з цих записів Алан два роки поспіль отримував нагороди New Musical Express за звукорежисуру.',
  'Далі були альбом Ела Стюарта Modern Times і платівка Ambrosia з піснею Holding On to Yesterday. Саме ця платівка принесла Аланові другу номінацію на «Ґреммі». Спродюсований ним сингл Джона Майлза High Fly, що вже здобув успіх у Британії, піднімається в американських чартах. Він також спродюсував новий сингл The Hollies Boulder to Birmingham.',
  'Еріка Вулфсона можна назвати архітектором проєкту. Саме захоплення По спонукало його запропонувати Аланові Парсонсу переосмислити невмирущі твори цієї незвичайної людини засобами рок-музики у формі концептуального альбому. Ерік написав альбом разом з Аланом і брав активну участь у його створенні як виконавчий продюсер.',
  'Ендрю Павелл — аранжувальник і диригент, який з повним правом може сказати, що пізнав усі грані сучасної музики. Випускник музичного відділення Королівського коледжу в Кембриджі, він працював із такими різними митцями, як Штокгаузен, Булез і Ліґеті, Донован, Лео Сеєр, The Hollies, Ел Стюарт, Humble Pie і Джон Майлз. Мабуть, найбільший внесок Ендрю в альбом — «Падіння дому Ашерів». Він один з авторів твору, а ще він аранжував партії оркестру й хорів, що тут домінують, і диригував ними.'
 ]
};

const players=[
 ['Bass','Бас','David Paton, Joe Puerta'],
 ['String bass','Контрабас','Darryl Runswick'],
 ['Drums','Барабани','Stuart Tosh, Burleigh Drummond'],
 ['Guitars','Гітари','Ian Bairnson, David Paton, David Pack, Alan Parsons'],
 ['Keyboards','Клавішні','Billy Lyall, Christopher North, Eric Woolfson, Andrew Powell, Francis Monkman, Alan Parsons'],
 ['Cimbalom and kantele','Цимбали й кантеле','John Leach'],
 ['Vocals','Вокал','John Miles, Arthur Brown, Alan Parsons, Terry Sylvester, Leonard Whiting, Jack Harris, Eric Woolfson, Jane Powell, Smokey Parsons, David Paton, Stuart Tosh, The English Chorale']
];
export const parsonsSession={
 en:[
  'Recorded and mixed at Abbey Road Studios, London, between July 1975 and January 1976.',
  'Produced and engineered by Alan Parsons. Executive producer Eric Woolfson. Orchestra and choir arranged and conducted by Andrew Powell. Orchestral contractor David Katz.',
  'Assistant engineers Pat Stapley and Chris Blair. Mastered by Doug Sax at the Mastering Lab, Hollywood, California. Technical consultants Keith O. Johnson and Gordon Parry.',
  'The Harmony Vocoder on “The Raven” was invented and built by EMI Central Research Laboratories and is exclusively available at Abbey Road Studios.',
  ...players.map(([en,,names])=>en+' — '+names),
  'With acknowledgement also to the two hundred musicians who played on the album. Special thanks to Russ Regan, Bob Britton, Bob Howes, Ken Townsend and all at Abbey Road.',
  'By courtesy of EMI Records Ltd (David Paton, Stuart Tosh, Ian Bairnson and Billy Lyall), Gull Records Ltd (Arthur Brown), Decca Records Ltd (John Miles and Jack Harris) and Epic Records (Terry Sylvester).',
  'Cover by Hipgnosis. Front sleeve designed by Hipgnosis and Hardie. Inside layout and graphics by Colin Elgie. Photography by Storm Thorgerson, Aubrey Powell and Peter Christopherson. Portrait of Alan Parsons by Sam Emerson.',
  '© 1975 Woolfsongs Limited, M.C.P.S. All tracks reproduced with permission. US and Canadian sub-publishing by Fox Fanfare Music Inc. / Woolfsongs Limited.'
 ],
 uk:[
  'Записано й зведено в лондонській студії Abbey Road з липня 1975-го до січня 1976-го.',
  'Продюсер і звукорежисер — Алан Парсонс. Виконавчий продюсер — Ерік Вулфсон. Аранжування оркестру й хору та диригування — Ендрю Павелл. Добір оркестрантів — Девід Кац.',
  'Асистенти звукорежисера — Пат Стейплі й Кріс Блер. Мастеринг — Даґ Сакс у Mastering Lab, Голлівуд, Каліфорнія. Технічні консультанти — Кіт О. Джонсон і Ґордон Паррі.',
  'Вокодер Harmony у «The Raven» винайшли й побудували в центральних дослідницьких лабораторіях EMI. Він доступний лише в Abbey Road Studios.',
  ...players.map(([,uk,names])=>uk+' — '+names),
  'Дякуємо також двомстам музикантам, які грали на альбомі. Особлива подяка Рассу Реґану, Бобу Бріттону, Бобу Гаузу, Кену Таунсенду й усім в Abbey Road.',
  'За сприяння EMI Records Ltd (David Paton, Stuart Tosh, Ian Bairnson і Billy Lyall), Gull Records Ltd (Arthur Brown), Decca Records Ltd (John Miles і Jack Harris) та Epic Records (Terry Sylvester).',
  'Обкладинка — Hipgnosis. Лицьовий бік — Hipgnosis і Гарді. Макет і графіка всередині — Колін Елджі. Фотографії — Сторм Торґерсон, Обрі Павелл і Пітер Крістоферсон. Портрет Алана Парсонса — Сем Емерсон.',
  '© 1975 Woolfsongs Limited, M.C.P.S. Усі композиції відтворено з дозволу видавця. Субвидавці у США й Канаді — Fox Fanfare Music Inc. / Woolfsongs Limited.'
 ]
};
