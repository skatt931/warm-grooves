const picks=[
 [773190,'Холодне світло, механічний пульс і голос, який раптом перестає звучати людським.','Cold light, a mechanical pulse and a voice that suddenly stops sounding human.'],
 [1139484,'Почни з другої сторони. «Warszawa» майже не потребує слів, щоб у голові виник краєвид.','Start with side two. “Warszawa” barely needs words to put a landscape in your head.'],
 [36569143,'Нічний монтаж зі спогадів і голосів. Слухай, ніби йдеш містом, яке знаєш тільки зі снів.','A night montage of memories and voices. Listen as if walking through a city you only know from dreams.'],
 [3925223,'Пульс, голоси, дзвони й переходи, які працюють як монтаж. Тут варто поставити цілу сторону.','A pulse, voices, clocks and transitions that play like film edits. Put on a whole side.'],
 [12112689,'Турецький прог-рок, у якому клавішні й гітари змінюють декорації посеред пісні.','Turkish prog in which the keys and guitars change the scenery mid-song.'],
 [35396587,'Коли замість нічної вулиці хочеться театральної сцени: гітари, голоси й відчуття, що зараз підніметься завіса.','For a theatre stage instead of a night street: guitars, voices and the feeling that the curtain is about to rise.']
];
export function filmShelf(records,lang){
 const uk=lang==='uk';
 const byId=new Map(records.map(record=>[record.id,record]));
 return {
  title:uk?'Кіно без екрана':'Cinema without a screen',
  label:uk?'З моєї полиці · 01':'From my shelf · 01',
  intro:uk?'Платівки, що самі підказують кадр. Можна почати з першої або взяти ту, чия сцена зачепила.':'Records that suggest a scene before you see one. Start at the beginning, or pick whichever scene draws you in.',
  items:picks.flatMap(([id,ua,en])=>byId.has(id)?[{record:byId.get(id),note:uk?ua:en}]:[])
 };
}
