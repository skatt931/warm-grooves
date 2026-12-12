import {escapeHtml as e,safeUrl} from './catalogue.js';
import {dossiers} from './editorial-data.js';
import {pressingDetails} from './pressing-details.js';
import {credits} from './pressing-credits.js';
import {printedSleeves} from './printed-sleeve-data.js';
import {onlineSleeves} from './online-sleeve-data.js';

const mediaLabels={
 'studio-audio':{uk:'Студійний запис',en:'Studio audio'},
 'live-video':{uk:'Виконання наживо',en:'Live performance'},
 archive:{uk:'Архів',en:'Archive'}
};
const ui={
 uk:{label:'Редакційна вкладка',open:'Розгорнути буклет',look:'01 / Роздивись конверт',studio:'02 / Зазирни за лаштунки',listen:'03 / Постав голку'},
 en:{label:'Editorial insert',open:'Unfold the booklet',look:'01 / Look at the sleeve',studio:'02 / Go behind the sessions',listen:'03 / Drop the needle'}
};
function urlOf(value) {
 try { const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password?u:null; }
 catch { return null; }
}

export function genericMediaSearch(url) {
 const u=urlOf(url?.replaceAll?.('&amp;','&')??url);
 if(!u)return false;
 let pathname=u.pathname.toLowerCase();
 try { pathname=decodeURIComponent(pathname); } catch { /* an invalid path is not a useful search */ }
 if(['www.youtube.com','youtube.com','m.youtube.com'].includes(u.hostname))return pathname==='/results'||pathname==='/results/';
 if(u.hostname!=='commons.wikimedia.org')return false;
 const title=u.searchParams.get('title')?.toLowerCase()||'';
 return /(?:^|\/)special:(?:mediasearch|search)(?:\/|$)/.test(pathname)||
  ['special:mediasearch','special:search'].includes(title)||pathname==='/w/index.php'&&u.searchParams.has('search');
}

// The catalogue generator currently emits whole list rows consisting of search URLs.
// Clean those rows and their orphaned labels while leaving genuine sources intact.
export function stripGenericMediaSearch(markdown) {
 if(typeof markdown!=='string')return markdown;
 const parts=markdown.split(/\n\s*\n/g);
 const output=[];
 let changed=false;
 for(const part of parts) {
  let removed=false;
  const clean=part.split('\n').map(line=>line.replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g,
   (token,label,url)=>{if(!genericMediaSearch(url))return token;removed=true;return '';}))
   .filter(line=>!/^\s*[-*]?\s*$/.test(line)).join('\n').trim();
  if(removed){
   changed=true;
   if(!clean&&/^\*\*[^\n]+\*\*$/.test(output.at(-1)||''))output.pop();
  }
  if(clean)output.push(clean);
 }
 return changed?output.join('\n\n'):markdown;
}

export function validEditorialMedia(entry) {
 const u=urlOf(entry?.url);
 if(!u||!Object.hasOwn(mediaLabels,entry.kind)||genericMediaSearch(entry.url))return false;
 try { decodeURIComponent(u.pathname); } catch { return false; }
 if(['live-video','studio-audio'].includes(entry.kind)){
  return ['www.youtube.com','youtube.com','m.youtube.com'].includes(u.hostname)&&u.pathname==='/watch'&&
   /^[\w-]{11}$/.test(u.searchParams.get('v')||'')&&!u.searchParams.has('autoplay');
 }
 return u.pathname!=='/'&&!u.searchParams.has('autoplay');
}
const pick=(localized,lang)=>localized[lang]??localized.en;

export function editorialFor(record,lang) {
 const d=dossiers[record?.id];
 if(!d)return undefined;
 const {visual,media,cue}=d;
 return {
  title:pick(d.title,lang),hook:pick(d.hook,lang),albumKey:d.albumKey,year:d.year,
  visual:{galleryIndex:visual.galleryIndex,title:ui[lang]?.look??ui.en.look,alt:lang==='uk'?(visual.galleryIndex===1?'Зворот конверта':'Лицьова обкладинка'):(visual.galleryIndex===1?'Back of the sleeve':'Front cover'),description:pick(visual.description,lang),credit:pick(visual.credit,lang)},
  story:pick(d.story,lang),
  cue:{...cue,note:pick(cue.note,lang)},
  media:validEditorialMedia(media)?{kind:media.kind,url:media.url,title:pick(media.title,lang),context:pick(media.context,lang)}:undefined,
  sources:d.sources.filter(item=>urlOf(item.url)&&!genericMediaSearch(item.url)).map(item=>({...item,label:pick(item.label,lang)}))
 };
}

const catalogueWords={
 uk:{label:'Вкладка з фонотеки',fallback:'Редакційна нотатка · не з конверта',studio:'02 / Про цей запис',front:'Лицьова обкладинка',cover:'Обкладинка цього видання',edition:'Видання у фонотеці',opener:'Почни з першої доріжки: так починається саме це видання.',sideB:'Переверни платівку:',next:'Якщо хочеться продовжити:'},
 en:{label:'Collection insert',fallback:'Editorial note · not from the sleeve',studio:'02 / About the record',front:'Front cover',cover:'Cover of this edition',edition:'Collection pressing',opener:'Start with the opening track to hear how this edition begins.',sideB:'Flip the record for:',next:'To keep listening:'}
};
const cleanCatalogueText=value=>typeof value==='string'?stripGenericMediaSearch(value).split(/\n\s*\n/).map(paragraph=>paragraph
 .replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/^\s*[-*]\s+/gm,'').replace(/\*\*/g,'').trim()).find(Boolean):undefined;

const printedWords={
 uk:{label:'З конверта цього видання',surfaces:{label:'З етикетки платівки',insert:'З вкладки цього видання'},contentTypes:{credits:'Вихідні дані з оригіналу',tracklist:'Як надруковано треклист'},excerpt:'Переклад уривка',summary:'Стислий переказ оригіналу',scan:'Фото з оригінальним текстом',drawing:'Роздивитися оригінальний текст',languages:{ru:'російська',bg:'болгарська',nl:'нідерландська',ja:'японська',cs:'чеська',sk:'словацька',en:'англійська',uk:'українська',de:'німецька',fr:'французька',tr:'турецька',pl:'польська',it:'італійська'}},
 en:{label:'From this pressing',surfaces:{label:'From the record label',insert:'From the original insert'},contentTypes:{credits:'Credits on the original',tracklist:'How the tracks are printed'},excerpt:'Translated excerpt',summary:'Summary of the original text',scan:'Scan of the original text',drawing:'Inspect the original text',languages:{ru:'Russian',bg:'Bulgarian',nl:'Dutch',ja:'Japanese',cs:'Czech',sk:'Slovak',en:'English',uk:'Ukrainian',de:'German',fr:'French',tr:'Turkish',pl:'Polish',it:'Italian'}}
};
export function printedSleeveFor(record,lang,pressing=[]){
 const source=printedSleeves[record?.id]??onlineSleeves[record?.id];
 if(!source)return undefined;
 const galleryIndex=typeof source.sourcePath==='string'?pressing.findIndex(photo=>photo.src===source.sourcePath):-1;
 const secondIndex=source.secondPath?pressing.findIndex(photo=>photo.src===source.secondPath):-1;
 if(source.secondPath&&secondIndex<0)return undefined;
 const external=galleryIndex<0?urlOf(source.sourceUrl)?.href:undefined;
 if(galleryIndex<0&&!external)return undefined;
 const words=printedWords[lang]??printedWords.en;
 const original=source.sourceLanguage===lang;
 const readMode=source.kind==='translation'
  ? (original?'Original liner notes':lang==='uk'?'Переклад супровідного тексту':'Liner notes in translation')
  : words.contentTypes[source.contentType]??(original?(source.kind==='excerpt'?(lang==='uk'?'Уривок оригіналу':'Excerpt in the original language'):(lang==='uk'?'Стислий переказ':'Condensed notes')):words[source.kind]);
 return {
  galleryIndex,secondIndex,external,larger:urlOf(source.sourceImageUrl)?.href,label:words.surfaces[source.surface]??words.label,
  scan:source.sourceFormat==='publisher'?(lang==='uk'?'Оригінальний текст у видавця':'Original text at the label'):words.scan,
  drawing:source.sourceFormat==='publisher'?(lang==='uk'?'Читати чеський оригінал у видавця':'Read the original at the label'):words.drawing,
  credit:pick(source.credit,lang),session:source.session?.[lang],
  language:words.languages[source.sourceLanguage],readMode,text:pick(source.text,lang),
  excerpt:source.excerpt?{text:pick(source.excerpt,lang),label:original?(lang==='uk'?'Уривок оригіналу':'Excerpt in the original language'):words.excerpt}:undefined
 };
}

export function bookletFor(record,lang) {
 const authored=editorialFor(record,lang);
 if(authored)return {...authored,kind:'editorial'};
 if(!(Number.isSafeInteger(record?.id)&&record.id>0&&typeof record.title==='string'&&record.title.trim()))return undefined;
 const uk=lang==='uk';
 const words=catalogueWords[uk?'uk':'en'];
 const sections=(uk?record.sectionsUk:record.sectionsEn)??{};
 const summary=cleanCatalogueText(uk?record.summaryUk:record.summaryEn);
 const context=['history','making','genre','artist'].map(key=>cleanCatalogueText(sections[key])).find(paragraph=>paragraph&&paragraph!==summary);
 const tracks=(Array.isArray(record.tracks)?record.tracks:[]).filter(track=>typeof track?.title==='string'&&track.title.trim()&&(!track.position||/^(?:[A-Z]+[0-9]+|[0-9]+(?:[-.][0-9]+)*|[A-Z])$/i.test(track.position.trim())));
 const opening=tracks[0];
 const flip=tracks.find(track=>/^B1?$/i.test(track.position?.trim()||''));
 const second=flip&&flip!==opening?flip:tracks[1];
 const cue=opening?{track:opening.title,position:opening.position,note:words.opener,
  next:second?{track:second.title,position:second.position,label:second===flip?words.sideB:words.next}:undefined}:undefined;
 const metadata=[record.date,record.label,record.format].filter(value=>typeof value==='string'&&value.trim()&&value!=='—');
 return {
  kind:'catalogue',title:record.title,year:/\b\d{4}\b/.exec(record.date||'')?.[0],
  visual:{galleryIndex:0,title:(ui[lang]??ui.en).look,alt:words.front,credit:words.cover,description:metadata.length?words.edition+': '+metadata.join(' · '):''},
  story:[summary,context].filter(Boolean),cue,sources:[]
 };
}

export function editorialAuditLinks() {
 return Object.keys(dossiers).flatMap(id=>{
  const dossier=editorialFor({id},'en');
  const context='editorial '+id+' · '+dossier.albumKey;
  return [
   ...(dossier.media?[{url:dossier.media.url,context:context+' · '+dossier.media.kind}]:[]),
   ...dossier.sources.map(item=>({url:item.url,context:context+' · source'}))
  ];
 });
}

const anchor=(url,label,decoration='')=>`<a ${decoration}href="${e(safeUrl(url))}" target="_blank" rel="noopener noreferrer">${e(label)}</a>`;

/** The printed material stays in History and starts open; readers can fold it. */
export function printedHistoryMarkup(printed,lang){
 if(!printed)return '';
 return `<details class="printed-history" open>
  <summary id="printed-history-title">${e(printed.label)}</summary>
  <div class="printed-history-body" lang="${lang}">${printedHistoryBody(printed,lang)}</div>
 </details>`;
}

export function readingHead(label,lang){
 const option=(code,name)=>`<button type="button" lang="${code}" data-read-lang="${code}" aria-pressed="${lang===code}">${name}</button>`;
 return `<div class="reading-head">
   <p class="printed-history-type">${e(label)}</p>
   <div role="group" aria-label="${lang==='uk'?'Мова нотаток':'Reading language'}">${option('uk','УКР')}${option('en','ENG')}</div>
  </div>`;
}

export function printedHistoryBody(printed,lang){
 const language=printed.language?` · ${printed.language}`:'';
 const link=printed.external?anchor(printed.external,printed.drawing,'data-online-sleeve '):
  `<button type="button" class="printed-history-source" data-booklet-photo="${printed.galleryIndex}">${e(printed.drawing)}</button>`;
 const second=printed.secondIndex>=0?` · <button type="button" class="printed-history-source" data-booklet-photo="${printed.secondIndex}">${lang==='uk'?'Друге фото':'Second scan'}</button>`:'';
 return `${readingHead(printed.readMode+language,lang)}
  ${printed.session?`<h4 class="essay-credit">${e(printed.credit)}</h4>`:''}
  ${printed.text.map(paragraph=>`<p>${e(paragraph)}</p>`).join('')}
  ${printed.session?`<div class="session-print">${printed.session.map(p=>`<p>${e(p)}</p>`).join('')}</div>`:''}
  ${printed.excerpt?`<p class="printed-history-type">${e(printed.excerpt.label)}</p><blockquote>${e(printed.excerpt.text)}</blockquote>`:''}
  <p class="printed-history-credit">${printed.session?'':e(printed.credit)+' · '}${link}${second}${printed.larger?` · ${anchor(printed.larger,lang==='uk'?'Фото з вищою роздільністю':'Higher-resolution photo')}`:''}</p>`;
}

/** coverMarkup is trusted HTML from the existing local gallery renderer. */
export function bookletMarkup(record,lang,coverMarkup='',printed) {
 const d=bookletFor(record,lang);
 if(!d)return '';
 const words=ui[lang]||ui.en;
 const base=d.kind==='catalogue'?(catalogueWords[lang]||catalogueWords.en):words;
 const m=d.media,c=d.cue;
 const cueText=cue=>[cue.position,cue.track].filter(Boolean).map(e).join(' · ');
 return `<details class="album-booklet" id="album-booklet" data-booklet-kind="${d.kind}" data-booklet-source="${printed?'pressing':'editorial'}" aria-labelledby="booklet-title">
  <summary>${lang==='uk'?'Буклет':'Album booklet'}</summary>
  <div class="booklet-head"><span class="booklet-kicker">${e(printed?.label??(catalogueWords[lang]??catalogueWords.en).fallback)}${d.year?` · ${e(d.year)}`:''}</span>
   <strong id="booklet-title">${e(printed?record.title:d.title)}</strong></div>
  <div class="booklet-pages">
   ${printed?`<div class="booklet-cover-page printed-cover"><h3>${e(printed.scan)}</h3>
    <figure>${printed.external?anchor(printed.external,printed.drawing,'data-online-sleeve '):coverMarkup}<figcaption>${e(printed.credit)}</figcaption></figure>
   </div>`:`<div class="booklet-cover-page"><h3>${e(d.visual.title)}</h3>
    ${coverMarkup?`<figure>${coverMarkup}<figcaption>${e(d.visual.credit)}</figcaption></figure>`:`<small>${e(d.visual.credit)}</small>`}
    ${d.visual.description?`<p>${e(d.visual.description)}</p>`:''}
   </div>
   ${d.story.length?`<div><h3>${e(base.studio)}</h3>${d.story.map(paragraph=>`<p>${e(paragraph)}</p>`).join('')}</div>`:''}`}
   ${c?`<div><h3>${e(printed?(lang==='uk'?'Підказка до прослуховування · від фонотеки':'Listening cue · editorial'):words.listen)}</h3><span class="editorial-cue">${cueText(c)}</span><p>${e(c.note)}</p>${c.next?`<p>${e(c.next.label)} <strong>${cueText(c.next)}</strong></p>`:''}
   ${m?`<div class="editorial-media">${anchor(m.url,m.title,`data-editorial-media="${e(m.kind)}" `)}<small>${e(pick(mediaLabels[m.kind],lang))} · ${e(m.context)}</small></div>`:''}
   ${d.sources.length?`<div class="booklet-links editorial-sources">${d.sources.map(item=>anchor(item.url,item.label)).join('')}</div>`:''}</div>`:''}
  </div>
 </details>`;
}

export function creditsMarkup(record,lang){
 const rows=credits[record.id]??[];
 const note=pressingDetails[record.id];
 if((!note&&!rows.length)||printedSleeves[record.id]?.session)return '';
 const ukrainian=lang==='uk';
 const title=rows.length?(ukrainian?'Учасники й автори видання':'Personnel & credits'):(ukrainian?'Про це видання':'Pressing details');
 return `<details class="release-credits" lang="${lang}">
  <summary>${title}</summary>
  ${note?`<p>${e(note[ukrainian?1:0])}</p>`:''}
  ${rows.length?`<dl>${rows.map(([en,uk,names])=>`<div><dt>${e(ukrainian?uk:en)}</dt><dd>${e(names)}</dd></div>`).join('')}</dl>`:''}
  ${anchor(record.url,ukrainian?'Дані цього видання на Discogs':'Edition on Discogs')}
 </details>`;
}
