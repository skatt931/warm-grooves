import {curatedShelfMarkup,shelfIdFromUrl,syncCuratedShelf,handleCuratedShelfClick} from './curated-shelf.js';
import {horizontalWheelDirection,crateKeyDirection,recordIdFromHash} from './navigation.js';
import {bookletMarkup,bookletFor,printedSleeveFor,printedHistoryMarkup,readingHead,printedHistoryBody,creditsMarkup,editorialFor,genericMediaSearch,stripGenericMediaSearch} from './booklet.js';
import './editorial.css';
import {reduced,lightAlbum,wireCrate,departingSleeve,transferRecord,wireTurntable} from './experience.js';
import './style.css';
import './mobile-polish.css';
import './inserts.css';
import './presentation-polish.css';
import './curated-shelf.css';
import {arrangeInserts} from './inserts.js';
import {mountGallery} from './gallery.js';
import './gallery.css';
import './navigation.css';
import './release-polish.css';
import './hardware-polish.css';
import './motion-polish.css';
import {brandMarkup,collectionHome,grooveMark} from './brand.js';
import {moods} from './moods.js';
import {defaultOrder, filterRecords, nextIndex, escapeHtml as e, safeUrl, markdown} from './catalogue.js';
import {labelPhoto} from './pressing.js';
import './collection.css';
import {trackMarkup,wireLyrics} from './lyrics.js';
import './folds.css';
import {laterKey,laterWords,savedRecords,laterMarkup} from './listen-later.js';
import './listen-later.css';
const words = {
 en:{crate:'Record crate',shelf:'From my shelf',hold:'Hold to slow the record',arm:'Tonearm position',archive:'Artist archive',archiveDate:'Photo date',archiveUnknown:'Date not documented',photographs:'Photography',photoHint:'The sleeve, the artists, the era',photo:'Photograph',previousPhoto:'Previous photograph',nextPhoto:'Next photograph',enlarge:'View full size',photoCredit:'Release photographs · Discogs contributors',ukNotes:'Original Ukrainian collection notes',brand:'Warm grooves',tag:'A PERSONAL VINYL COLLECTION',collection:'Collection',about:'A little about it',title:'Some things',italic:'sound better',last:'on vinyl.',intro:'A sleeve to hold. A needle to drop.\nA little time to get lost in the music.',browse:'TAKE YOUR TIME. FIND YOUR RECORD.',records:'records',years:'years of music',countries:'countries',featured:'ON THE SLEEVE',hint:'Scroll or swipe to dig through',search:'Search & filter',filters:'Filters',placeholder:'Artist, album, label…',allGenres:'All genres',allMoods:'All mood stations',moodSort:'By mood',allFormats:'All formats',lp:'Albums / LPs',single:'7-inch singles',order:'Collection order',artist:'Artist A–Z / А–Я',year:'Original year · newest',reset:'Clear filters',empty:'No records in this crate.',emptyText:'Try a different artist or give your filters a fresh start.',back:'Back to the collection',original:'ORIGINAL MATERIAL',pressing:'YOUR PRESSING',country:'COUNTRY / MARKET',label:'LABEL & CATALOGUE',format:'FORMAT',condition:'MEDIA / SLEEVE',rating:'MY RATING',story:'Behind the record',tracks:'Tracks & lyrics',sources:'Sources & artwork',discogs:'View this pressing on Discogs',gallery:'Explore the sleeve & labels',notes:'Collection notes',pause:'Pause rotation',spin:'Spin the record',close:'Close',prev:'Previous record',next:'Next record',random:'Surprise me',footer:'Collected with care. Played with love.',made:'ANALOG SOUL. DIGITAL HOME.',install:'Install collection',offline:'Offline · catalogue and photo previews',ready:'Available offline',aboutTitle:'A small collection.\nA whole world of sound.',aboutText:'This is Ihor’s personal record shelf: Ukrainian releases, progressive rock, jazz, old favourites and unexpected finds. Every pressing has its own place, and every sleeve has a story.',aboutMore:'{count} releases, documented in a personal Discogs catalogue. Pressing dates are kept separate from the original recording dates. Artwork and release details belong to their respective artists, labels and contributors. Listening notes are available in Ukrainian and English.',aboutEnd:'Pick a record. Give it a little time.',results:'matching records',grid:'All records',view:'Explore record',unrated:'Not rated',unknown:'Not documented',motion:'Motion',on:'On',off:'Off'},
 uk:{crate:'Скринька платівок',shelf:'З моєї полиці',hold:'Утримуйте, щоб сповільнити платівку',arm:'Положення тонарма',archive:'Архів виконавця',archiveDate:'Дата фото',archiveUnknown:'Дату не зазначено',photographs:'Фотографії',photoHint:'Конверт, виконавці та епоха',photo:'Фотографія',previousPhoto:'Попереднє фото',nextPhoto:'Наступне фото',enlarge:'На весь екран',photoCredit:'Фотографії видання · спільнота Discogs',ukNotes:'Оригінальні нотатки українською',brand:'Теплий звук',tag:'ОСОБИСТА ВІНІЛОВА КОЛЕКЦІЯ',collection:'Колекція',about:'Трохи про неї',title:'Деякі речі',italic:'краще звучать',last:'на вінілі.',intro:'Взяти конверт. Опустити голку.\nНа мить загубитися в музиці.',browse:'НЕ ПОСПІШАЙТЕ. ЗНАЙДІТЬ СВОЮ ПЛАТІВКУ.',records:'платівок',years:'років музики',countries:'країн',featured:'НА КОНВЕРТІ',hint:'Гортайте коліщатком або свайпом',search:'Пошук і фільтри',filters:'Фільтри',placeholder:'Виконавець, альбом, лейбл…',allGenres:'Усі жанри',allMoods:'Усі станції настрою',moodSort:'За настроєм',allFormats:'Усі формати',lp:'Альбоми / LP',single:'7-дюймові сингли',order:'Порядок колекції',artist:'Виконавець А–Я / A–Z',year:'Рік оригіналу · новіші',reset:'Скинути фільтри',empty:'У цьому ящику поки порожньо.',emptyText:'Спробуйте іншого виконавця або скиньте фільтри.',back:'Назад до колекції',original:'ОРИГІНАЛЬНИЙ МАТЕРІАЛ',pressing:'ВАШЕ ВИДАННЯ',country:'КРАЇНА / РИНОК',label:'ЛЕЙБЛ І КАТАЛОЖНИЙ НОМЕР',format:'ФОРМАТ',condition:'ПЛАТІВКА / КОНВЕРТ',rating:'МОЯ ОЦІНКА',story:'Історія платівки',tracks:'Треки й тексти',sources:'Джерела й оформлення',discogs:'Це видання на Discogs',gallery:'Конверт, розворот та етикетки',notes:'Нотатки колекції',pause:'Зупинити обертання',spin:'Обертати платівку',close:'Закрити',prev:'Попередня платівка',next:'Наступна платівка',random:'Здивуйте мене',footer:'Зібрано дбайливо. Зіграно з любов’ю.',made:'АНАЛОГОВА ДУША. ЦИФРОВИЙ ДІМ.',install:'Встановити колекцію',offline:'Офлайн · каталог і мініатюри',ready:'Доступно офлайн',aboutTitle:'Маленька колекція.\nЦілий світ звуку.',aboutText:'Це особиста полиця Ігоря: українські релізи, прогресивний рок, джаз, давні улюбленці й несподівані знахідки. Кожне видання має своє місце, а кожен конверт — свою історію.',aboutMore:'{count} релізів із особистого каталогу Discogs. Дати конкретного видання відокремлено від дат оригінального матеріалу. Обкладинки й дані належать відповідним виконавцям, лейблам та авторам. Нотатки для прослуховування доступні українською та англійською.',aboutEnd:'Оберіть платівку. Приділіть їй трохи часу.',results:'платівок знайдено',grid:'Усі платівки',view:'Відкрити платівку',unrated:'Без оцінки',unknown:'Не зазначено',motion:'Анімація',on:'Увімк.',off:'Вимк.'}
};
const icons={
 bookmark:'<path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z"/>',
 forward:'<path d="M3 12h18m-7-7 7 7-7 7"/>',
 outward:'<path d="M5 19 19 5M6 5h13v13"/>',
 crate:'<path d="M4 5v14m4-14v14m4-14v14m4-14 4 14"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',left:'<path d="m14 6-6 6 6 6"/>',right:'<path d="m10 6 6 6-6 6"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',grid:'<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><rect x="14" y="14" width="6" height="6"/>',shuffle:'<path d="M3 6h3c5 0 7 12 12 12h3m-4-4 4 4-4 4M3 18h3c2 0 4-3 5-5m2-3c2-3 3-4 5-4h3m-4-4 4 4-4 4"/>',disc:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M5 12a7 7 0 0 1 7-7"/>'};
const icon=(key)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key]||icons.disc}</svg>`;
const read=(key,fallback)=>{try{return localStorage.getItem(key)||fallback;}catch{return fallback;}};
const save=(key,value)=>{try{localStorage.setItem(key,value);}catch{/* Storage is optional. */}};
let lang=read('vinyl-language',navigator.language.startsWith('uk')?'uk':'en'); if(!words[lang])lang='uk';
let motion=read('vinyl-motion',matchMedia('(prefers-reduced-motion: reduce)').matches?'off':'on');
let dialogSequence=0,returnRect=null,closing=false;
const historyDocument=performance.timeOrigin;
const ownsRecordEntry=()=>history.state?.wgRecord&&history.state.historyDocument===historyDocument;
let galleries={},archives={},unmountGallery=null;
const initialFilters=()=>({query:'',genre:'all',mood:'all',format:'all',sort:defaultOrder});
let records=[], filtered=[], index=0, view='stack', filters=initialFilters(), searchOpen=false, selected=null, installEvent=null, priorFocus=null;
const t=key=>words[lang][key]||laterWords[lang][key]||key;
const asset=path=>{if(!path)return path; if(/^https?:/.test(path))return path; return `${import.meta.env.BASE_URL}${String(path).replace(/^\/+/, '')}`;};
const fetchCatalogue=name=>fetch(asset(__CATALOGUE_ASSETS__[name]));
const app=document.querySelector('#app');
// Dialogs and scroll targets may acquire programmatic focus after a pointer
// action. Keep that focus for accessibility without drawing a keyboard ring.
const setInput=type=>{document.documentElement.dataset.input=type;};
document.addEventListener('pointerdown',()=>setInput('pointer'),true);
document.addEventListener('keydown',event=>{
 if(!['Alt','Control','Meta','Shift'].includes(event.key))setInput('keyboard');
},true);

const countriesUk={'Ukraine':'Україна','Germany':'Німеччина','Czechoslovakia':'Чехословаччина','Japan':'Японія','Europe':'Європа','German Democratic Republic (GDR)':'НДР','UK':'Велика Британія','Turkey':'Туреччина','US':'США','USA & Europe':'США та Європа','India':'Індія','Bulgaria':'Болгарія','Yugoslavia':'Югославія','USSR':'СРСР','Czech Republic':'Чехія'};
const original=r=>lang==='uk'?r.original:r.originalEn??r.original.replaceAll('1930-ті','1930s').replaceAll('1950-ті','1950s').replaceAll('1960-ті','1960s').replaceAll('1980-ті','1980s').replace('11 квітня 1978','11 April 1978').replace('18 березня 1965','18 March 1965').replace('10–11 січня 1990','10–11 January 1990').replace('1969–1972 записи; 1990 компіляція','1969–1972 recordings; 1990 compilation').replace('барокові твори XVIII ст.; оркестровка Stokowski — XX ст.','18th-century compositions; 20th-century Stokowski orchestrations');
const country=r=>lang==='uk'?(countriesUk[r.country]||r.country):r.country;
const summary=r=>lang==='uk'?r.summaryUk:(r.summaryEn||r.summaryUk);
const storyHeadings={
 uk:{artist:'Виконавець і його сцена',history:'Розширена історія',making:'Як створювали запис',genre:'Як звучить жанр',listening:'На що звернути увагу',edition:'Видання та його оформлення'},
 en:{artist:'The artist and their scene',history:'Extended story',making:'Making the record',genre:'How the genre sounds',listening:'What to listen for',edition:'The pressing and its artwork'}
};
function storyNotes(r){
 const notes=lang==='uk'?r.sectionsUk:(r.sectionsEn||{});
 return Object.entries(notes).flatMap(([key,body])=>{
  const clean=stripGenericMediaSearch(body).trim();if(!clean)return [];
  return [`<details class="story-note" data-section="${e(key)}"><summary>${e(storyHeadings[lang][key]||key)}</summary>${markdown(clean)}</details>`];
 }).join('');
}
const moodName=key=>moods[key]?.[lang]||t('unknown');
const cover=(r,cls='',lazy=true)=>`<img class="${cls}" src="${asset(r.cover)}" alt="${e(r.artist)} — ${e(r.title)}" ${lazy?'loading="lazy"':'fetchpriority="high"'} draggable="false" width="600" height="600">`;
function labelStyle(record, side=0){
 const photo=labelPhoto(record,galleries[record.id],side);
 return `url('${asset(photo)}')`;
}
function isSingle(record){
 return record.format.includes('7"');
}
function disk(r,cls=''){
 return `<div class="vinyl ${cls}" data-size="${isSingle(r)?7:12}" aria-hidden="true">
   <div class="vinyl-label" style="background-image:${labelStyle(r)}"><span></span></div>
 </div>`;
}
function cinemaShelfMarkup(){return curatedShelfMarkup(records,lang,shelfIdFromUrl(),cover);}
let later=[],laterOpen=false,persistent=true;
function bookmark(r){
 const active=later.includes(r);
 const label=e(t(active?'remove':'add')+' · '+r.title);
 return `<button data-save="${r.id}" aria-pressed="${active}" title="${label}" aria-label="${label}">${icon('bookmark')}</button>`;
}
function syncLater(){
 const toggle=app.querySelector('.later-toggle');
 toggle.setAttribute('aria-expanded',String(laterOpen));
 toggle.setAttribute('aria-label',t('later')+' · '+later.length);
 toggle.querySelector('small').textContent=later.length||'';
 for(const button of app.querySelectorAll('[data-save]')){
  const record=records.find(r=>r.id===Number(button.dataset.save));
  const active=later.includes(record);
  button.setAttribute('aria-pressed',String(active));
  button.title=t(active?'remove':'add')+' · '+record.title;
  button.setAttribute('aria-label',button.title);
 }
 const panel=app.querySelector('#later');
 if(laterOpen)panel.innerHTML=laterMarkup(later,{t,icon,cover,persistent});
}
function showLater(open,focus=true){
 laterOpen=open;
 const panel=app.querySelector('#later');
 panel.hidden=!open;
 app.querySelector('#record-area').hidden=open;
 app.querySelector('#filter-panel').hidden=open||!searchOpen;
 app.querySelector('.search-toggle').setAttribute('aria-expanded',String(!open&&searchOpen));
 const byMood=view==='grid'&&filters.sort==='mood';
 app.querySelector('.mood-toggle').setAttribute('aria-pressed',String(!open&&byMood));
 app.querySelector('.collection-tab').setAttribute('aria-pressed',String(!open&&!byMood));
 syncLater();
 if(!open)centerCrate();
 if(!focus)return;
 app.querySelector(open?'#later-title':'.later-toggle').focus({preventScroll:true});
 softReveal(open?panel:app.querySelector('#record-area'));
}
function changeLater(id,action){
 const position=later.findIndex(r=>r.id===id);
 if(position===-1){
  if(action!=='toggle')return;
  later.push(records.find(r=>r.id===id));
 }else if(action==='toggle'||action==='remove')later.splice(position,1);
 else{
  const target=position+(action==='up'?-1:1);
  if(!later[target])return;
  [later[position],later[target]]=[later[target],later[position]];
 }
 try{localStorage.setItem(laterKey,JSON.stringify(later.map(r=>r.id)));persistent=true;}
 catch{persistent=false;}
 syncLater();
 if(action==='toggle')return;
 const row=action==='remove'?later[Math.min(position,later.length-1)]?.id:id;
 const entry=app.querySelector(`[data-entry="${row}"]`);
 (entry?.querySelector(`[data-order="${action}"]:enabled`)||entry?.querySelector('.later-record')||app.querySelector('#later-title')).focus();
}
window.addEventListener('storage',event=>{
 if(!records.length||(event.key!==laterKey&&event.key!==null))return;
 later=savedRecords(event.newValue,records);
 syncLater();
});
function render(){
 document.documentElement.lang=lang; document.documentElement.dataset.motion=motion;
 document.title=`${t('brand')} · ${lang==='uk'?'Вінілова колекція':'Vinyl collection'}`;
 app.innerHTML=`<div class="listening-room">
 <header class="header">
  ${brandMarkup(location.href,lang)}
  <nav aria-label="${t('collection')}">
   <button class="collection-tab" data-action="collection">${t('collection')}</button>
   <button class="mood-toggle" data-action="mood" aria-controls="record-area" aria-pressed="false">${t('moodSort')}</button>
   <a href="#from-my-shelf">${t('shelf')}</a>
  </nav>
  <div class="header-tools">
   <button class="later-toggle" data-action="later" aria-controls="later" title="${t('later')}">${icon('bookmark')}<span>${t('later')}</span><small></small></button>
   <button class="icon-button search-toggle" data-action="search" aria-label="${t('search')}" aria-expanded="${searchOpen}" aria-controls="filter-panel">${icon('search')}<span aria-hidden="true">${t('filters')}</span></button>
   <button class="lang ${lang==='en'?'active':''}" data-lang="en" aria-pressed="${lang==='en'}">ENG</button><span>/</span>
   <button class="lang ${lang==='uk'?'active':''}" data-lang="uk" aria-pressed="${lang==='uk'}">УКР</button>
  </div>
 </header>
 <main id="collection" class="hero">
  <div class="collection-player">
   <div id="filter-panel" ${searchOpen?'':'hidden'}>${filterMarkup()}</div>
   <div id="record-area"></div>
   <section id="later" hidden aria-labelledby="later-title"></section>
  </div>
 </main></div>
 ${cinemaShelfMarkup()}
 <footer><button class="footer-about" data-action="about">${t('about')}</button><button class="motion-toggle" data-action="motion">${t('motion')}: ${motion==='on'?t('on'):t('off')}</button><button id="install" data-action="install" ${installEvent?'':'hidden'}>${t('install')}</button><span id="connection" class="connection" role="status">${navigator.onLine?'':t('offline')}</span></footer><dialog id="detail-dialog" aria-labelledby="detail-title"></dialog><dialog id="about-dialog" aria-labelledby="about-title"></dialog><dialog id="photo-dialog" aria-label="${t('photographs')}"></dialog>`;
 bind(); renderRecord(); showLater(laterOpen,false);
}
function filterMarkup(){
 const genres=[...new Set(records.flatMap(r=>r.genres))].sort();
 const options=(field,entries)=>entries.map(([value,label])=>`<option value="${e(value)}" ${filters[field]===value?'selected':''}>${e(label)}</option>`).join('');
 return `<div class="search-field">
   ${icon('search')}<input id="search" type="search" aria-label="${t('search')}" placeholder="${t('placeholder')}" value="${e(filters.query)}">
   <button class="icon-button" data-action="search" aria-label="${t('close')}">${icon('close')}</button>
  </div>
  <div class="filter-selects">
   <select id="genre" aria-label="${t('allGenres')}">${options('genre',[['all',t('allGenres')],...genres.map(genre=>[genre,genre])])}</select>
   <select id="mood" aria-label="${t('allMoods')}">${options('mood',[['all',t('allMoods')],...Object.keys(moods).map(key=>[key,moodName(key)])])}</select>
   <select id="format" aria-label="${t('allFormats')}">${options('format',[['all',t('allFormats')],['lp',t('lp')],['single',t('single')]])}</select>
   <select id="sort" aria-label="${t('order')}">${options('sort',[['artist',t('artist')],['collection',t('order')],['mood',t('moodSort')],['year',t('year')]])}</select>
   <button class="reset-button" data-action="reset">${t('reset')}</button>
  </div>`;
}
function recordGrid(items){
 const grid=group=>`<div class="record-grid">${group.map(r=>`<div class="grid-item"><button class="grid-record" data-record="${r.id}">${cover(r)}<strong>${e(r.artist)}</strong><span>${e(r.title)}</span></button>${bookmark(r)}</div>`).join('')}</div>`;
 if(filters.sort!=='mood')return grid(items);
 const groups=new Map();
 for(const record of items){
  if(!groups.has(record.mood))groups.set(record.mood,[]);
  groups.get(record.mood).push(record);
 }
 return [...groups].map(([mood,group])=>{
  const description=moods[mood]?.description[lang];
  return `<section class="mood-group" aria-labelledby="mood-${e(mood)}">
   <h2 id="mood-${e(mood)}">${e(moodName(mood))} <small>${group.length}</small></h2>
   ${description?`<p>${e(description)}</p>`:''}
   ${grid(group)}
  </section>`;
 }).join('');
}
function resultSummary(){
 const parts=[
  filters.query.trim()?('‹'+filters.query.trim()+'›'):'',
  filters.genre!=='all'?filters.genre:'',
  filters.mood!=='all'?moodName(filters.mood):'',
  filters.format!=='all'?t(filters.format==='lp'?'lp':'single'):''
 ].filter(Boolean);
 if(!parts.length)return '';
 return `<div class="active-filters"><p>${e(parts.join(' · '))}</p><button class="text-button" data-action="reset">${t('reset')}</button></div>`;
}
const pad=value=>String(value).padStart(2,'0');
function crateMarkup(){
 return `<div class="crate">
   <div class="crate-head">
    <h2>${icon('crate')}${t('crate')}</h2>
    <button data-action="grid">${icon('grid')}${t('grid')}</button>
   </div>
   <div class="crate-row" role="group" aria-label="${t('crate')}">
    ${filtered.map((record,i)=>`<button tabindex="-1" data-index="${i}" title="${e(record.artist)} — ${e(record.title)}">${cover(record)}</button>`).join('')}
   </div>
 </div>`;
}
function centerCrate(smooth=false){
 const row=app.querySelector('.crate-row');
 if(!row)return;
 const choice=row.children[index];
 row.scrollTo({
  left:choice.offsetLeft+(choice.offsetWidth-row.clientWidth)/2,
  behavior:smooth&&!reduced()?'smooth':'instant'
 });
}
function renderRecord(direction=0,{reveal=false}={}){
 const area=document.querySelector('#record-area');
 if(direction&&view==='stack'&&area.querySelector('.record-stage')){
  updateStack(area,direction);
  return;
 }
 const byMood=view==='grid'&&filters.sort==='mood';
 app.querySelector('.mood-toggle').setAttribute('aria-pressed',String(byMood));
 app.querySelector('.collection-tab').setAttribute('aria-pressed',String(!byMood));
 filtered=filterRecords(records,filters);
 index=Math.min(index,Math.max(0,filtered.length-1));
 if(!filtered.length){
  area.innerHTML=`<div class="empty">${icon('disc')}<h2>${t('empty')}</h2><p>${t('emptyText')}</p><button class="primary" data-action="reset">${t('reset')}</button></div>`;
  return;
 }
 const shuffle=`<button class="shuffle" data-action="random" aria-label="${t('random')}" title="${t('random')}" ${filtered.length<2?'disabled':''}>${icon('shuffle')}</button>`;
 if(view==='grid'){
  area.innerHTML=`<div class="grid-heading" tabindex="-1">
   <span role="status">${filtered.length} ${t('results')}</span>${shuffle}
   <button class="text-button" data-action="stack">${t('back')} ${icon('arrow')}</button>
  </div>${resultSummary()}${recordGrid(filtered)}`;
  if(reveal)softReveal(area);
  return;
 }
 const record=filtered[index];
 const arrow=action=>`<button class="round-button" data-action="${action}" aria-label="${t(action)}" ${filtered.length<2?'disabled':''}>${icon('forward')}</button>`;
 area.innerHTML=`${resultSummary()}<section class="showcase" aria-label="${t('collection')}">
  <div class="record-stage">
   <div class="main-record">
    ${disk(record)}
    <button class="front-sleeve">${cover(record,'',false)}<span class="sleeve-edge"></span></button>
   </div>
  </div>
  <div class="record-caption">
   <div class="record-title" aria-live="polite" aria-atomic="true">
    <p></p><h2></h2>
    <div class="record-tags"><span></span><i></i><span></span><i></i><span></span><i></i><span class="player-speed"></span></div>
   </div>
   <div class="record-actions"><button class="explore">${t('view')} ${icon('outward')}</button>${bookmark(record)}${shuffle}</div>
   <div class="arrows">
    ${arrow('prev')}${arrow('next')}
    <div class="record-number">${pad(index+1)}<span> / ${pad(filtered.length)}</span></div>
    <input class="gauge" type="range" min="1" max="${filtered.length}" value="${index+1}"
     aria-label="${t('crate')}" ${filtered.length<2?'disabled':''}>
   </div>
  </div>
 </section>${crateMarkup()}`;
 updateStack(area,0);
 bindStage();
 if(reveal)softReveal(area);
}
function softReveal(element){
 for(const effect of element.getAnimations())if(effect.id==='view-reveal')effect.cancel();
 if(!reduced())element.animate([{opacity:.76},{opacity:1}],{id:'view-reveal',duration:165,easing:'ease-out'});
}
function updateStack(area,direction){
 const r=filtered[index];
 const coverButton=area.querySelector('.front-sleeve');
 const image=coverButton.querySelector('img');
 const saveButton=area.querySelector('[data-save]');
 if(Number(saveButton.dataset.save)!==r.id){
  const focused=document.activeElement===saveButton;
  saveButton.outerHTML=bookmark(r);
  if(focused)area.querySelector('[data-save]').focus({preventScroll:true});
 }
 image.src=asset(r.cover);
 image.alt=r.artist+' — '+r.title;
 coverButton.dataset.record=String(r.id);
 coverButton.setAttribute('aria-label',t('view')+': '+r.title);
 area.querySelector('.explore').dataset.record=String(r.id);
 area.querySelector('.vinyl').dataset.size=isSingle(r)?7:12;
 area.querySelector('.vinyl-label').style.backgroundImage=labelStyle(r);
 area.querySelector('.record-number').firstChild.nodeValue=pad(index+1);
 const dial=area.querySelector('.gauge');
 dial.value=index+1;
 dial.setAttribute('aria-valuetext',`${index+1} / ${filtered.length} · ${r.artist} — ${r.title}`);
 const artist=area.querySelector('.record-title p'), title=area.querySelector('.record-title h2');
 artist.title=artist.textContent=r.artist;
 title.title=title.textContent=r.title;
 const longTitle=r.title.length>26 || r.title.split(' ').some(word=>word.length>=10);
 title.dataset.size=r.title.length>50?'small':longTitle?'medium':'large';
 const [year,genre,format,speed]=area.querySelectorAll('.record-tags span');
 year.textContent=r.original.match(/\d{4}/g)?.at(-1)||r.date;
 genre.textContent=filters.genre==='all'?r.genres[0]:filters.genre;
 if(filters.mood!=='all')genre.textContent=moodName(r.mood);
 format.textContent=isSingle(r)?'7″':'LP';
 speed.textContent=r.format.includes('45 RPM')?'45 RPM':'33⅓ RPM';
 const row=area.querySelector('.crate-row');
 const last=row.querySelector('[aria-current]');
 if(last){
  last.removeAttribute('aria-current');
  last.tabIndex=-1;
 }
 row.children[index].tabIndex=0;
 row.children[index].setAttribute('aria-current','true');
 centerCrate(!!direction);
 lightAlbum(r.cover);
 const sleeve=area.querySelector('.main-record'),vinyl=sleeve.querySelector(':scope > .vinyl');
 for(const el of [sleeve,vinyl])for(const effect of el.getAnimations()){
  if(effect.id==='crate-entry'||effect.id==='crate-vinyl')effect.cancel();
 }
 if(!reduced() && (direction||!searchOpen)){
  if(direction)sleeve.animate([
   {translate:direction>0?'25px 0':'-25px 0',rotate:direction>0?'5deg':'-5deg',scale:'.89',opacity:.1},
   {translate:'none',rotate:'none',scale:'1',opacity:1}
  ],{id:'crate-entry',duration:425,easing:'cubic-bezier(.22,.75,.2,1)'});
  vinyl.animate([
   {translate:'-57% 0',rotate:'-8deg',offset:0},
   {translate:'-54% 0',rotate:'-7deg',offset:.2},
   {translate:'1.2% 0',rotate:'1deg',offset:.84},
   {translate:'none',rotate:'none'}
  ],{id:'crate-vinyl',duration:780,easing:'cubic-bezier(.22,.16,.28,1)'});
  if(!direction)return;
  const caption=area.querySelector('.record-title');
  caption.getAnimations().forEach(animation=>animation.cancel());
  caption.animate([{opacity:0,translate:'0 10px'},{opacity:1,translate:'none'}],{duration:340,easing:'ease-out'});
 }
}
function selectCover(button){
 const delta=Number(button.dataset.index)-index;
 if(delta)advance(delta);
 else openRecord(filtered[index].id,true,app.querySelector('.front-sleeve img'),button);
}
window.addEventListener('resize',()=>centerCrate());
function advance(delta){
 if(filtered.length<2)return;
 const active=document.activeElement,action=active?.dataset.action;
 const fromCover=active?.classList.contains('front-sleeve');
 departingSleeve(document.querySelector('.record-stage'),delta);
 index=nextIndex(index,delta,filtered.length);renderRecord(delta);
 if(action==='next'||action==='prev')document.querySelector('.arrows [data-action="'+action+'"]')?.focus({preventScroll:true});
 else if(fromCover)document.querySelector('.front-sleeve')?.focus({preventScroll:true});
}
let wheelLock=0;
function bindStage(){const stage=document.querySelector('.record-stage');if(!stage)return;
 stage.addEventListener('wheel',event=>{
  const delta=horizontalWheelDirection(event);if(!delta||filtered.length<2)return;
  event.preventDefault();
  const now=Date.now();if(now-wheelLock<650)return;
  wheelLock=now;advance(delta);
 },{passive:false});
 wireCrate(stage,advance);
 app.querySelector('.gauge').oninput=event=>{
  const delta=event.target.valueAsNumber-1-index;
  if(delta)advance(delta);
 };
 const row=app.querySelector('.crate-row');
 // Touch devices scroll the strip natively. Add direct dragging with a mouse.
 let start=null;
 row.onpointerdown=event=>{
  if(event.button===0&&event.pointerType==='mouse')start={x:event.clientX,scroll:row.scrollLeft};
 };
 row.onpointermove=event=>{
  if(!start||!event.buttons)return;
  const dx=event.clientX-start.x;
  if(!row.hasPointerCapture(event.pointerId)){
   if(Math.abs(dx)<6)return;
   row.setPointerCapture(event.pointerId);
  }
  row.scrollLeft=start.scroll-dx;
 };
 row.onpointerup=row.onpointercancel=()=>{start=null;};

}
const handledCloseEvents=new WeakMap();
function bind(){
 app.onclick=event=>{
 if(handleCuratedShelfClick(event,app,records,lang,cover))return;
 const choice=event.target.closest('.crate-row [data-index]');
 if(choice){selectCover(choice);return;}
 const home=event.target.closest('a[data-home]');
 if(home&&event.button===0&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){
  event.preventDefault();
  const url=collectionHome(location.href),current=filtered[index]?.id;
  if(url!==location.pathname+location.search+location.hash)history.pushState(null,'',url);
  filters=initialFilters();view='stack';searchOpen=false;laterOpen=false;
  index=Math.max(0,filterRecords(records,filters).findIndex(r=>r.id===current));
  render();window.scrollTo({top:0,behavior:'instant'});
  if(event.detail===0)document.querySelector('[data-home]')?.focus({preventScroll:true});
  return;
 }const langButton=event.target.closest('[data-lang]');if(langButton){lang=langButton.dataset.lang;save('vinyl-language',lang);render();return;}
 const saveButton=event.target.closest('[data-save]');
 if(saveButton){changeLater(Number(saveButton.dataset.save),'toggle');return;}
 const order=event.target.closest('[data-order]');
 if(order){changeLater(Number(order.closest('[data-entry]').dataset.entry),order.dataset.order);return;}
 const bookletPhoto=event.target.closest('[data-booklet-photo]');if(bookletPhoto){unmountGallery?.openPressing(Number(bookletPhoto.dataset.bookletPhoto),bookletPhoto,event.detail>0);return;}
 const item=event.target.closest('.main-record > .vinyl')?app.querySelector('.front-sleeve'):event.target.closest('[data-record]');
 if(item){
  openRecord(Number(item.dataset.record),true,item.querySelector('img')||app.querySelector('.front-sleeve img'),item);
  return;
 }
 const action=event.target.closest('[data-action]')?.dataset.action;
 if(action==='later'){showLater(!laterOpen);return;}
 if(action==='pick-later'){
  const pick=later[Math.floor(Math.random()*later.length)];
  openRecord(pick.id,true,null,event.target.closest('button'));
  return;
 }
 if(laterOpen&&['collection','mood','search'].includes(action)){
  showLater(false,false);
  if(action==='search')searchOpen=false;
 }
 if(action==='collection'||(action==='stack'&&filters.sort==='mood')){
  const current=filtered[index]?.id;
  if(filters.sort==='mood')filters.sort=defaultOrder;
  app.querySelector('#sort').value=filters.sort;
  index=Math.max(0,filterRecords(records,filters).findIndex(record=>record.id===current));
  view='stack';
  renderRecord(0,{reveal:true});
  window.scrollTo({top:0,behavior:'instant'});
  if(event.detail===0)app.querySelector('.front-sleeve')?.focus({preventScroll:true});
  return;
 }
 if(action==='next')advance(1);if(action==='prev')advance(-1);
 if(action==='random'&&filtered.length){
  if(view==='grid'){
   view='stack';
   const shift=filtered.length>1?1+Math.floor(Math.random()*(filtered.length-1)):0;
   index=nextIndex(index,shift,filtered.length);
   renderRecord(0,{reveal:true});
   document.querySelector('.collection-player').scrollIntoView({behavior:reduced()?'instant':'smooth',block:'start'});
  }else if(filtered.length>1)advance(1+Math.floor(Math.random()*(filtered.length-1)));
 }
 if(action==='grid'||action==='stack'){
  const next=action==='grid'?'grid':'stack';
  if(view!==next){
   view=next;renderRecord(0,{reveal:true});
   window.scrollTo({top:0,behavior:'instant'});
   if(action==='stack')document.querySelector('[data-action=grid]').focus({preventScroll:true});
   else if(event.detail===0)document.querySelector('.grid-heading')?.focus({preventScroll:true});
  }
 }
 if(action==='mood'){
  document.querySelector('#sort').value=filters.sort='mood';
  view='grid';index=0;
  setFiltersOpen(false);
  renderRecord(0,{reveal:true});
  document.querySelector('.grid-heading')?.focus({preventScroll:true});
 }
 if(action==='search'){
  setFiltersOpen(!searchOpen);
  document.querySelector(searchOpen?'#search':'.search-toggle').focus({preventScroll:true});
 }
 if(action==='reset'){filters=initialFilters();index=0;document.querySelector('#filter-panel').innerHTML=filterMarkup();bindFilters();renderRecord();document.querySelector(searchOpen?'#search':'.grid-heading,.front-sleeve')?.focus({preventScroll:true});}
 if(action==='about')openAbout();
 if(action==='collection-home')closeDialogs(true,!laterOpen);
 if(action==='close')closeDialogs();
 if(action==='motion'){motion=motion==='on'?'off':'on';save('vinyl-motion',motion);document.documentElement.dataset.motion=motion;event.target.closest('button').textContent=`${t('motion')}: ${motion==='on'?t('on'):t('off')}`;}
 if(action==='install')install();
 };
 bindFilters();
 for(const dialog of document.querySelectorAll('dialog')){
  dialog.addEventListener('cancel',event=>{
   if(dialog.id!=='photo-dialog'){event.preventDefault();closeDialogs();}
  });
  dialog.addEventListener('click',event=>{
   if(event.target===dialog){
    if(dialog.id==='photo-dialog'){if(typeof dialog.requestClose==='function')dialog.requestClose();else dialog.close();}
    else closeDialogs();
   }
  });
  dialog.addEventListener('close',()=>{
   // Scripted closes are cleaned up immediately; the native close event is queued.
   const count=handledCloseEvents.get(dialog)||0;
   if(count){if(count===1)handledCloseEvents.delete(dialog);else handledCloseEvents.set(dialog,count-1);return;}
   onDialogClosed(dialog);
  });
 }
}
function setFiltersOpen(open){
 searchOpen=open;
 const panel=document.querySelector('#filter-panel');
 panel.hidden=!open;
 if(open)softReveal(panel);
 document.querySelector('.search-toggle').setAttribute('aria-expanded',String(open));
}
function bindFilters(){document.querySelector('#search').oninput=event=>{filters.query=event.target.value;index=0;renderRecord();};for(const name of ['genre','mood','format','sort'])document.querySelector(`#${name}`).onchange=event=>{filters[name]=event.target.value;if(name==='sort'&&filters.sort==='mood')view='grid';index=0;renderRecord();};}
function releaseIntro(record){
 const notes=summary(record).trim();
 const first=notes.split(/\n\s*\n/)[0].replace(/\*\*/g,'').trim();
 const sentence=first.match(/^.{25,155}?[.?!](?=\s|$)/u)?.[0]||first;
 const short=sentence.length>155?sentence.slice(0,151).replace(/\s+\S*$/u,'')+'…':sentence;
 const hook=editorialFor(record,lang)?.hook||short;
 // Keep the text intact when the introduction is an excerpt or a separate note.
 const remainder=hook&&notes.startsWith(hook)?notes.slice(hook.length).trim():notes;
 return {intro:hook&&remainder?`<p class="record-hook">${e(hook)}</p>`:'',body:markdown(remainder||notes)};
}
function releaseSources(record){
 const entries=[[record.url,t('discogs')],...(record.sources||[]).filter(url=>!genericMediaSearch(url)).flatMap(url=>{
  const safe=safeUrl(url);if(safe==='#')return [];
  const host=new URL(safe).hostname.replace(/^www\./,'');
  const label=record.sourceTitles?.[url];
  const fallback=host.endsWith('.wikipedia.org')?(lang==='uk'?'Вікіпедія':'Wikipedia'):host;
  return [[safe,label?.trim()&&!/^https?:/i.test(label)?label:fallback]];
 })];
 const used=new Set();
 return entries.flatMap(([url,label])=>{
  const safe=safeUrl(url);if(safe==='#'||used.has(safe))return [];used.add(safe);
  return [`<a href="${e(safe)}" target="_blank" rel="noopener noreferrer">${e(label)}</a>`];
 }).join('');
}
function bookletImage(record,printed){
 const visual=printed??bookletFor(record,lang)?.visual;
 if(!visual)return '';
 const inspect=image=>`<button type="button" class="booklet-photo-open" data-booklet-photo="${visual.galleryIndex}" aria-label="${e(printed?.drawing??(lang==='uk'?'Роздивитися конверт':'Inspect the sleeve'))}">${image}</button>`;
 if(!printed&&visual.galleryIndex===0)return inspect(cover(record));
 const photo=galleries[String(record.id)]?.[visual.galleryIndex];
 if(!photo?.src)return '';
 const src=asset(photo.src);
 const thumb=import.meta.env.DEV?'':asset('/thumbs'+photo.src);
 const image=`<img src="${e(src)}" alt="${e(visual.alt||visual.title||visual.scan)}" loading="lazy" decoding="async" width="${Number(photo.width)||600}" height="${Number(photo.height)||600}">`;
 return inspect(thumb?`<picture><source media="(max-width:760px)" srcset="${e(thumb)}">${image}</picture>`:image);
}
function deckMarkup(record,still){
 const rpm=record.format.includes('45 RPM')?45:33;
 return `<div class="turntable ${still?'paused':''}" data-rpm="${rpm}">
   ${disk(record,'playing-disc')}
   <div class="tonearm"></div>
   <span class="power-light"></span>
   <span class="speed">${rpm===45?'45':'33⅓'}</span>
   <button type="button" class="motor" data-action="rotation" aria-label="${still?t('spin'):t('pause')}" aria-pressed="${!still}" ${still?'disabled':''}></button>
  </div>
  <button type="button" class="unpacking-sleeve" data-booklet-photo="0" aria-label="${t('enlarge')} · ${e(record.title)}">${cover(record,'',false)}</button>`;
}
function openRecord(id,updateUrl=true,origin=null,trigger=null){const r=records.find(r=>r.id===id);if(!r)return;dialogSequence++;selected=r;lightAlbum(r.cover);closing=false;returnRect=origin?.getBoundingClientRect();priorFocus=trigger||document.activeElement;
 if(origin?.closest('.front-sleeve')){
  const stage=origin.closest('.main-record');
  returnRect={
   ...returnRect.toJSON(),
   disc:stage.querySelector('.vinyl').getBoundingClientRect(),
   size:stage.offsetWidth
  };
 }
 const {intro,body}=releaseIntro(r);
 const dialog=document.querySelector('#detail-dialog');const still=reduced();const fact=(label,value)=>`<div><dt>${t(label)}</dt><dd>${e(value||t('unknown'))}</dd></div>`;
 dialog.innerHTML=`<div class="detail-top"><button class="text-button" data-action="collection-home">${icon('left')}${t(laterOpen?'returnLater':'back')}</button><span class="eyebrow"><span>№ ${String(r.number).padStart(2,'0')} / ${records.length}</span>${bookmark(r)}</span></div><header class="detail-intro"><p class="eyebrow">${e(r.artist)}</p><h2 id="detail-title">${e(r.title)}</h2><div class="detail-tags"><span>${e(original(r))}</span><span>${e(r.genres.join(' / '))}</span>${r.mood?`<span>${e(moodName(r.mood))}</span>`:''}</div>${intro}</header><div class="detail-layout"><div class="detail-visual">${deckMarkup(r,still)}<section class="release-gallery" aria-label="${t('photographs')}"><h3>${t('photographs')}</h3><p>${t('photoHint')}</p><div id="gallery-content"></div></section></div><article class="record-story"><h3>${t('story')}</h3><div class="summary">${body}</div>${storyNotes(r)}${trackMarkup(r,lang,t('tracks'))}<details class="edition-facts"><summary>${lang==='uk'?'Дані цього видання':'Pressing details'}</summary><dl class="pressing-facts">${fact('pressing',r.date)}${fact('country',country(r))}${fact('format',r.format)}${fact('label',r.label)}${r.condition&&r.condition!=='—'?fact('condition',r.condition):''}${r.rating&&!r.rating.startsWith('—')?fact('rating',r.rating):''}</dl></details><div class="source-links"><h3>${t('sources')}</h3>${releaseSources(r)}</div></article></div>`;
 delete dialog.dataset.closeTarget;dialog.dataset.hash=`#record-${r.id}`;document.body.classList.add('modal-open');dialog.showModal();dialog.scrollTop=0;
 const turnTo=wireTurntable(dialog,{hold:t('hold'),arm:t('arm'),label:side=>labelStyle(r,side),spin:t('spin'),pause:t('pause')});
 arrangeInserts(dialog,lang,turnTo,wireLyrics(dialog,r,lang));
 const printed=printedSleeveFor(r,lang,galleries[String(r.id)]);
 const historySection=dialog.querySelector('#album-history');
 renderGallery(()=>{
  const fold=historySection.querySelector('.printed-history');
  if(fold)fold.open=true;
  dialog.querySelector('[aria-controls="album-history"]').click();
 },!!printed);
 historySection.querySelector(':scope > h3').insertAdjacentHTML('afterend',printedHistoryMarkup(printed,lang));
 const reader=historySection.querySelector(printed?'.printed-history-body':'.summary');
 const collectionText=code=>readingHead(words[code].notes,code)+
  (code===lang?body:markdown(code==='uk'?r.summaryUk:r.summaryEn));
 if(!printed){
  reader.lang=lang;
  reader.innerHTML=collectionText(lang);
 }
 const creditsAfter=printed?reader.closest('details'):reader;
 creditsAfter.insertAdjacentHTML('afterend',creditsMarkup(r,lang));
 reader.onclick=event=>{
  const code=event.target.closest('[data-read-lang]')?.dataset.readLang;
  if(!code||reader.lang===code)return;
  reader.lang=code;
  const credits=historySection.querySelector('.release-credits');
  if(credits){
   const open=credits.open;
   credits.outerHTML=creditsMarkup(r,code);
   historySection.querySelector('.release-credits').open=open;
  }
  reader.innerHTML=printed?printedHistoryBody(printedSleeveFor(r,code,galleries[String(r.id)]),code):collectionText(code);
  reader.querySelector(`[data-read-lang="${code}"]`).focus({preventScroll:true});
 };
 if(printed)historySection.querySelector('.summary').insertAdjacentHTML('beforebegin',`<h4 class="history-context">${lang==='uk'?'Контекст від фонотеки':'Editorial context'}</h4>`);
 historySection.insertAdjacentHTML('beforeend',bookletMarkup(r,lang,bookletImage(r,printed),printed));
 if(isVisibleRect(returnRect))transferRecord(dialog,returnRect,dialog.querySelector('.unpacking-sleeve'),dialog.querySelector('.playing-disc'));else softReveal(dialog);if(updateUrl)history.pushState({wgRecord:true,returnHash:location.hash,historyDocument},'',`#record-${r.id}`);
}
function renderGallery(readNotes,hasPrint){
 if(!selected)return;
 unmountGallery?.();
 const pressing=galleries[String(selected.id)]?.length?galleries[String(selected.id)]:[{src:selected.cover,number:1}];
 unmountGallery=mountGallery({
  content:document.querySelector('#gallery-content'),dialog:document.querySelector('#photo-dialog'),
  readNotes,hasPrint,record:selected,pressing,archive:archives[String(selected.id)]||[],lang,t,icon,asset
 });
}
let pendingCollectionTop=false;
function onDialogClosed(dialog){
 if(dialog.open)return;
 if(dialog.id==='photo-dialog'){
  if(document.querySelector('#detail-dialog').open)document.body.classList.add('modal-open');
  return;
 }
 document.body.classList.remove('modal-open');
 const detail=dialog.id==='detail-dialog';
 const toTop=detail&&dialog.dataset.closeTarget==='top';
 if(detail){
  delete dialog.dataset.closeTarget;
  if(location.hash===dialog.dataset.hash){
   const url=location.pathname+location.search;
   if(toTop){
    // Reuse a plain collection entry when there is one. Preserve a distinct
    // shelf URL in history rather than sending the visible button back there.
    if(ownsRecordEntry()&&history.state.returnHash===''){
     pendingCollectionTop=true;
     history.back();
    }else history.replaceState(null,'',url);
   }else if(ownsRecordEntry()){
    history.back();
   }else{
    const shelf=new URLSearchParams(location.search).has('shelf');
    history.replaceState(null,'',url+(shelf?'#from-my-shelf':''));
    if(shelf)document.querySelector('#from-my-shelf')?.scrollIntoView({block:'start',behavior:'instant'});
   }
  }
  selected=null;
  lightAlbum(filtered[index]?.cover);
 }
 if(toTop){
  document.querySelector('[data-home]')?.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:'instant'});
 }else if(priorFocus?.isConnected&&priorFocus!==document.body)priorFocus.focus({preventScroll:true});
 else if(detail)focusCrateFallback();
}
let dismissAnimation,aboutExit;
const isVisibleRect=(r,top=0,bottom=innerHeight)=>r&&r.width>0&&r.height>0&&r.top+r.height/2>=top&&r.top+r.height/2<=bottom;
function closeDialogs(animate=true,toTop=false){
 const detail=document.querySelector('#detail-dialog');
 const about=document.querySelector('#about-dialog');
 if(toTop&&detail?.open)detail.dataset.closeTarget='top';
 const dismiss=()=>{
  for(const dialog of [...document.querySelectorAll('dialog[open]')].reverse()){
   const immediate=dialog.id!=='photo-dialog';
   if(immediate)handledCloseEvents.set(dialog,(handledCloseEvents.get(dialog)||0)+1);
   dialog.close();
   if(immediate)onDialogClosed(dialog);
  }
 };
 if(animate&&!reduced()&&about?.open&&!detail?.open){
  if(aboutExit)return;
  const effect=about.animate([{opacity:1},{opacity:0}],{duration:140,easing:'ease-in',fill:'forwards'});
  aboutExit=effect;
  let timer=0;
  const finish=()=>{
   if(aboutExit!==effect)return;
   aboutExit=null;clearTimeout(timer);
   if(about.open)dismiss();
   effect.cancel();
  };
  timer=setTimeout(finish,200);effect.finished.then(finish,()=>clearTimeout(timer));
  return;
 }
 if(animate&&!reduced()&&detail?.open&&!detail.classList.contains('transferring')){
  if(closing)return;
  closing=true;
  const sequence=dialogSequence;
  const panel=detail.getBoundingClientRect();
  const chrome=detail.querySelector('.detail-chrome')?.getBoundingClientRect();
  const disc=detail.querySelector('.playing-disc');
  // Never scroll the open release to start a closing animation. Reverse the
  // shared element only when both objects are visible and context is retained.
  if(!toTop&&isVisibleRect(returnRect)&&isVisibleRect(disc?.getBoundingClientRect(),chrome?.bottom??panel.top,panel.bottom)){
   transferRecord(detail,returnRect,detail.querySelector('.unpacking-sleeve'),disc,true)
    .finally(()=>{if(sequence===dialogSequence){dismiss();closing=false;}});
   return;
  }
  if(typeof detail.animate==='function'){
   dismissAnimation=detail.animate([{opacity:1,translate:'0 0'},{opacity:0,translate:'0 9px'}],{duration:170,easing:'cubic-bezier(.4,0,.7,1)',fill:'forwards'});
   const effect=dismissAnimation;
   let timer;
   const finish=()=>{
    clearTimeout(timer);
    if(dismissAnimation===effect)dismissAnimation=null;
    if(sequence===dialogSequence){dismiss();closing=false;}
    effect.cancel();
   };
   timer=setTimeout(finish,230);
   effect.finished.then(finish,()=>clearTimeout(timer));
   return;
  }
 }
 dialogSequence++;dismissAnimation?.cancel();dismissAnimation=null;aboutExit?.cancel();aboutExit=null;
 detail?._transferCancel?.();dismiss();closing=false;
}
function openAbout(){priorFocus=document.activeElement;const d=document.querySelector('#about-dialog');d.innerHTML=`<button class="icon-button about-close" data-action="close" aria-label="${t('close')}">${icon('close')}</button><span class="about-disc"><svg viewBox="0 0 32 32" aria-hidden="true">${grooveMark}</svg></span><p class="eyebrow">${t('tag')}</p><h2 id="about-title">${t('aboutTitle').replace('\n','<br>')}</h2><p>${t('aboutText')}</p><p>${t('aboutMore').replace('{count}',records.length)}</p><em>${t('aboutEnd')}</em>`;document.body.classList.add('modal-open');d.showModal();}
function focusCrateFallback(){
 if(laterOpen){app.querySelector('#later-title').focus({preventScroll:true});return;}
 const shelf=document.querySelector('#cinema-title'), cover=document.querySelector('.front-sleeve'), grid=document.querySelector('.grid-heading');
 (location.hash==='#from-my-shelf'&&shelf?shelf:cover||grid||shelf)?.focus({preventScroll:true});
}
window.addEventListener('keydown',event=>{
 if(event.defaultPrevented||document.querySelector('dialog[open]'))return;
 const active=document.activeElement;
 if(active?.matches('input,select,textarea,[contenteditable="true"]'))return;
 if(laterOpen){
  if(event.key==='Escape'){showLater(false);return;}
  if(event.key!=='/'||event.metaKey||event.ctrlKey||event.altKey)return;
  showLater(false,false);
 }
 if(event.key==='Escape'&&searchOpen){
  setFiltersOpen(false);
  app.querySelector('.search-toggle').focus();
  return;
 }
 const inRow=active?.closest('.crate-row');
 const delta=crateKeyDirection(event,view==='stack'&&(inRow||active===document.body||active?.closest('.record-stage,.record-caption')));
 if(delta&&inRow){
  event.preventDefault();
  const next=nextIndex(Number(active.dataset.index),delta,filtered.length);
  inRow.children[next].focus({preventScroll:true});
  if(next!==index)advance(next-index);
  return;
 }
 if(delta&&filtered.length>1){event.preventDefault();advance(delta);return;}
 if(event.key==='/'&&!event.metaKey&&!event.ctrlKey&&!event.altKey){
  event.preventDefault();
  if(!searchOpen)setFiltersOpen(true);
  document.querySelector('#search')?.focus();
 }
});
window.addEventListener('popstate',()=>{
 if(!records.length)return;
 syncCuratedShelf(app,records,lang,cover);
 const id=recordIdFromHash(location.hash);
 if(pendingCollectionTop){
  pendingCollectionTop=false;
  if(!id&&!location.hash)requestAnimationFrame(()=>{
   if(!location.hash&&!document.querySelector('dialog[open]'))window.scrollTo({top:0,behavior:'instant'});
  });
 }
 if(id&&records.some(r=>r.id===id)){
  if(selected?.id===id&&document.querySelector('#detail-dialog[open]'))return;
  closeDialogs(false);openRecord(id,false);
 }else closeDialogs(false);
});
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installEvent=event;const button=document.querySelector('#install');if(button)button.hidden=false;});
async function install(){if(!installEvent)return;await installEvent.prompt();await installEvent.userChoice;installEvent=null;document.querySelector('#install').hidden=true;}
for(const event of ['online','offline'])window.addEventListener(event,()=>{document.querySelector('#connection').textContent=navigator.onLine?'':t('offline');});
// Reloading the collection starts at the player. A fresh deep link or a
// back/forward traversal still keeps its intended destination.
const shelfAnchor='#from-my-shelf';
const restartingAtPlayer=performance.getEntriesByType('navigation')[0]?.type==='reload'&&
 (!location.hash||location.hash===shelfAnchor);
if(restartingAtPlayer){
 const restoration=history.scrollRestoration;
 history.scrollRestoration='manual';
 if(location.hash===shelfAnchor)history.replaceState(history.state,'',location.pathname+location.search);
 window.addEventListener('pageshow',()=>requestAnimationFrame(()=>{
  history.scrollRestoration=restoration;
 }),{once:true});
}
async function init(){try{const response=await fetchCatalogue('collection.json');if(!response.ok)throw Error('Catalogue unavailable');records=await response.json();try{const galleryResponse=await fetchCatalogue('gallery.json');if(galleryResponse.ok)galleries=await galleryResponse.json();}catch{/* A record's local cover remains available. */}try{const archiveResponse=await fetchCatalogue('archive.json');if(archiveResponse.ok)archives=await archiveResponse.json();}catch{/* Archives are optional when metadata is unavailable. */}
 later=savedRecords(read(laterKey,'[]'),records);
 // Feature a pressing on arrival while keeping the entire crate alphabetized.
 index=Math.max(0,filterRecords(records).findIndex(record=>record.id===3925223));
 render();const deep=recordIdFromHash(location.hash);if(deep)openRecord(deep,false);else if(location.hash===shelfAnchor)document.querySelector(shelfAnchor)?.scrollIntoView({block:'start',behavior:'instant'});
 if(import.meta.env.PROD&&'serviceWorker' in navigator){navigator.serviceWorker.register(asset('/sw.js')).catch(error=>console.warn('Offline registration unavailable:',error));}
 }catch(error){app.innerHTML=`<div class="load-error"><h1>${t('brand')}</h1><p>${lang==='uk'?'Не вдалося завантажити колекцію. Оновіть сторінку.':'The collection could not load. Please reload the page.'}</p><button onclick="location.reload()">${lang==='uk'?'Спробувати ще':'Try again'}</button></div>`;console.error(error);}}
init();
