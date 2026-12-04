import {escapeHtml as e} from './catalogue.js';

const picks=[
 [773190,'Холодне світло, механічний пульс і голос, який раптом перестає звучати людським.','Cold light, a mechanical pulse and a voice that suddenly stops sounding human.'],
 [1139484,'Почни з другої сторони. «Warszawa» майже не потребує слів, щоб у голові виник краєвид.','Start with side two. “Warszawa” barely needs words to put a landscape in your head.'],
 [36569143,'Нічний монтаж зі спогадів і голосів. Слухай, ніби йдеш містом, яке знаєш тільки зі снів.','A night montage of memories and voices. Listen as if walking through a city you only know from dreams.'],
 [3925223,'Пульс, голоси, дзвони й переходи, які працюють як монтаж. Тут варто поставити цілу сторону.','A pulse, voices, clocks and transitions that play like film edits. Put on a whole side.'],
 [12112689,'Турецький прог-рок, у якому клавішні й гітари змінюють декорації посеред пісні.','Turkish prog in which the keys and guitars change the scenery mid-song.'],
 [35396587,'Коли замість нічної вулиці хочеться театральної сцени: гітари, голоси й відчуття, що зараз підніметься завіса.','For a theatre stage instead of a night street: guitars, voices and the feeling that the curtain is about to rise.']
];

const collections={
 cinema:{
  uk:['Кіно без екрана','Платівки, що самі підказують кадр. Можна почати з першої або взяти ту, чия сцена зачепила.'],
  en:['Cinema without a screen','Records that suggest a scene before you see one. Start at the beginning, or pick whichever scene draws you in.'],
  picks
 },
 'last-tram':{
  uk:['Після останнього трамвая','Чотири платівки на той час, коли місто вже тихе, а додому ще не хочеться. Від голосу біля самого мікрофона до музики, яка лишає більше тиші, ніж слів.'],
  en:['After the last tram','Four records for when the city has gone quiet and you are not quite ready to go home. Start with a voice close to the microphone and end in the space beyond words.'],
  picks:[
   [4492798,'Почни з титульної: тихий оркестр лишає Сінатрі стільки місця, ніби він співає за сусіднім столиком.','Start with the title track: the quiet orchestra leaves Sinatra enough space to sound like he is singing at the next table.'],
   [1880076,'Далі — Біллі Голідей. Прислухайся не лише до голосу, а й до того, де вона навмисно відстає від акомпанементу.','Then Billie Holiday. Listen not just to the voice, but to where she deliberately hangs back from the accompaniment.'],
   [3397212,'Олмерова змінює світло: на цій празькій платівці великий ансамбль звучить ближче, ніж можна чекати.','Olmerová changes the light: on this Prague record, a large ensemble sounds closer than you might expect.'],
   [1139484,'Наостанок — друга сторона Low. Після трьох голосів «Warszawa» звучить як дорога, на якій уже можна мовчати.','Finish with side two of Low. After three voices, “Warszawa” sounds like a road you can finally travel in silence.']
  ]
 },
 'crossing-borders':{
  uk:['Музика, що перетинає кордони','Від карпатських інтонацій до анатолійських ритмів і назад до української пісні. Слухай, що аранжування змінює, а що залишає впізнаваним.'],
  en:['Music that crosses borders','From Carpathian inflections to Anatolian rhythms and back to Ukrainian song. Listen for what an arrangement changes and what stays recognizable.'],
  picks:[
   [38300811,'Karna починають із важких гітар, але карпатські інтонації тут не оздоба: вони тримають пісню зсередини.','Karna start with heavy guitars, but the Carpathian inflections are not decoration: they hold the song together from within.'],
   [12112689,'У Barış Manço мелодія часто йде своєю дорогою, навіть коли клавішні й гітари міняють навколо неї весь краєвид.','With Barış Manço, a melody often follows its own road even as the keys and guitars change the scenery around it.'],
   [26595347,'У «Su Sızıyor» зверни увагу, як електричний саз і ритм-секція по черзі виходять уперед.','On “Su Sızıyor”, listen to the electric saz and the rhythm section taking turns at the front.'],
   [33448796,'Наприкінці — Мертвий Півень. Тут зміна ритму й подачі дозволяє почути знайомі українські пісні так, ніби вони знову нові.','End with Mertvyi Piven. A change of pace and delivery lets familiar Ukrainian songs sound newly heard.']
  ]
 }
};
const hasShelf=id=>Object.hasOwn(collections,id);
const shelfKeys=Object.keys(collections);
const anchor='from-my-shelf';

export function shelfIdFromUrl(locationLike=globalThis.location){
 const id=new URLSearchParams(locationLike?.search).get('shelf');
 return hasShelf(id)?id:'cinema';
}

export function curatedShelf(records,lang,id='cinema'){
 const uk=lang==='uk';
 if(!hasShelf(id))id='cinema';
 const entry=collections[id];
 const [title,intro]=entry[uk?'uk':'en'];
 const byId=new Map(records.map(record=>[record.id,record]));
 const number=String(shelfKeys.indexOf(id)+1).padStart(2,'0');
 return {
  id,title,intro,number,
  label:`${uk?'З моєї полиці':'From my shelf'} · ${number}`,
  items:entry.picks.flatMap(([id,ua,en])=>byId.has(id)?[{record:byId.get(id),note:uk?ua:en}]:[])
 };
}

export function filmShelf(records,lang){return curatedShelf(records,lang,'cinema');}

export function curatedShelfMarkup(records,lang,id,cover,locationLike=globalThis.location){
 const shelf=curatedShelf(records,lang,id);
 if(!shelf.items.length)return '';
 const language=lang==='uk'?'uk':'en';
 const links=shelfKeys.map(key=>{
  const params=new URLSearchParams(locationLike?.search);
  params.set('shelf',key);
  const title=collections[key][language][0];
  return `<a href="?${e(params.toString())}#${anchor}" data-shelf="${key}"${key===shelf.id?' aria-current="true"':''}>${e(title)}</a>`;
 }).join('');
 const cards=shelf.items.map(({record,note})=>`<li><button class="cinema-card" data-record="${record.id}" aria-label="${e(record.artist)} — ${e(record.title)}">${cover(record)}<span><strong>${e(record.title)}</strong><span class="cinema-artist">${e(record.artist)}</span><span class="cinema-note">${e(note)}</span></span></button></li>`).join('');
 return `<section class="cinema-shelf" id="${anchor}" data-curated-shelf="${shelf.id}" aria-labelledby="cinema-title">
  <p class="cinema-label">${e(shelf.label)}</p>
  <nav class="cinema-nav" aria-label="${language==='uk'?'Добірки з моєї полиці':'Collections from my shelf'}">${links}</nav>
  <div class="cinema-panel">
   <header><h2 id="cinema-title" tabindex="-1">${e(shelf.title)}</h2><p>${e(shelf.intro)}</p></header>
   <ol>${cards}</ol>
  </div>
 </section>`;
}

const transitions=new WeakMap();
export function syncCuratedShelf(root,records,lang,cover,{locationLike=globalThis.location,animate=false}={}){
 const current=root.querySelector('#'+anchor);
 const next=shelfIdFromUrl(locationLike);
 if(!current||current.dataset.curatedShelf===next)return false;
 const template=document.createElement('template');
 template.innerHTML=curatedShelfMarkup(records,lang,next,cover,locationLike);
 const replacement=template.content.firstElementChild;
 if(!replacement)return false;
 const panel=current.querySelector('.cinema-panel');
 const from=panel.getBoundingClientRect().height;
 transitions.get(panel)?.stop();
 const focusWasInPanel=panel.contains(document.activeElement);
 current.dataset.curatedShelf=next;
 current.querySelector('.cinema-label').textContent=replacement.querySelector('.cinema-label').textContent;
 for(const link of current.querySelectorAll('[data-shelf]')){
  const updated=replacement.querySelector(`[data-shelf="${link.dataset.shelf}"]`);
  if(link.getAttribute('href')!==updated.getAttribute('href'))link.setAttribute('href',updated.getAttribute('href'));
  if(link.dataset.shelf===next)link.setAttribute('aria-current','true');
  else link.removeAttribute('aria-current');
 }
 panel.replaceChildren(...replacement.querySelector('.cinema-panel').children);
 if(focusWasInPanel)panel.querySelector('#cinema-title').focus({preventScroll:true});
 if(animate&&typeof panel.animate==='function'&&document.documentElement.dataset.motion!=='off'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const to=panel.getBoundingClientRect().height;
  const effect=panel.animate([{height:from+'px'},{height:to+'px'}],{duration:245,easing:'cubic-bezier(.22,.75,.2,1)'});
  const done=()=>{
   if(transitions.get(panel)!==run)return;
   clearTimeout(run.timer);
   transitions.delete(panel);
   delete panel.dataset.shelfChanging;
   effect.cancel();
  };
  const run={stop:done,timer:setTimeout(done,315)};
  transitions.set(panel,run);
  panel.dataset.shelfChanging='';
  effect.onfinish=done;
  for(const child of panel.children)child.animate([{opacity:.42,translate:'0 4px'},{opacity:1,translate:'0 0'}],{duration:230,easing:'ease-out'});
 }
 return true;
}

export function handleCuratedShelfClick(event,root,records,lang,cover){
 const link=event.target.closest('a[data-shelf]');
 if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return false;
 event.preventDefault();
 if(link.href!==location.href)history.pushState(null,'',link.href);
 syncCuratedShelf(root,records,lang,cover,{animate:true});
 return true;
}
