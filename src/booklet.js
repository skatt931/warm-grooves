import {readingFor} from './readings/index.js';
import {rolesCs,detailsCs} from './readings/edition-cs.js';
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

const textUi={
 uk:{band:'На смузі',notes:'З конверта',credits:'З видання',tracklist:'На обкладинці',label:'З етикетки',insert:'З вкладки',
  editorial:'Про платівку',language:'Мова нотаток',scan:'Оригінал',second:'Друге фото',large:'Фото з вищою роздільністю',publisher:'Читати чеський оригінал у видавця',
  partial:'Пропуски в доступному тексті позначено […].',edition:'Видання й учасники',
  languages:{ru:'російська',bg:'болгарська',nl:'нідерландська',ja:'японська',cs:'чеська',sk:'словацька',en:'англійська',uk:'українська',de:'німецька',fr:'французька',tr:'турецька',pl:'польська',it:'італійська'}},
 cs:{band:'Na pásce',notes:'Z obalu',credits:'Údaje z vydání',tracklist:'Na obalu',label:'Z etikety',insert:'Z přílohy',
  editorial:'O desce',language:'Jazyk textu',scan:'Originál',second:'Druhá fotografie',large:'Fotografie ve vyšším rozlišení',publisher:'Český originál u vydavatele',
  partial:'Chybějící pasáže jsou označeny […].',edition:'Vydání a účinkující',
  languages:{ru:'ruština',bg:'bulharština',nl:'nizozemština',ja:'japonština',cs:'čeština',sk:'slovenština',en:'angličtina',uk:'ukrajinština',de:'němčina',fr:'francouzština',tr:'turečtina',pl:'polština',it:'italština'}},
 en:{band:'Sleeve strip',notes:'Liner notes',credits:'On the sleeve',tracklist:'On the cover',label:'On the label',insert:'From the insert',
  editorial:'About the record',language:'Reading language',scan:'Original',second:'Second scan',large:'Higher-resolution photo',publisher:'Read the original at the label',
  partial:'Gaps in the available text are marked […].',edition:'Pressing & credits',
  languages:{ru:'Russian',bg:'Bulgarian',nl:'Dutch',ja:'Japanese',cs:'Czech',sk:'Slovak',en:'English',uk:'Ukrainian',de:'German',fr:'French',tr:'Turkish',pl:'Polish',it:'Italian'}}
};
const sourceCs={
 380174:'D. Uchov · vnitřní strana obalu',773190:'Úvodní text a údaje z rozkládacího obalu',
 2012409:'Miloš Skalka · 1987',3925223:'Česká příloha Supraphonu',4492798:'Původní text vydavatelství Capitol',
 4527412:'Životopisy a údaje o nahrávce',5515083:'Životopisná data Edgara Allana Poea',6236802:'Andrej Gavrilov · Melodija',
 7460489:'Supraphon 1113 3226 · 1983',32903040:'Páska na obalu edice Target',34906838:'Japonská páska obi · Project Re:Vinyl'
};
const languageNames={uk:['УКР','Українська'],cs:['ČES','Čeština'],en:['ENG','English']};
export function printedSleeveFor(record,lang,pressing=[]){
 const raw=printedSleeves[record?.id]??onlineSleeves[record?.id];
 if(!raw)return;
 const source=readingFor(record.id,raw);
 const galleryIndex=source.sourcePath?pressing.findIndex(photo=>photo.src===source.sourcePath):-1;
 const secondIndex=source.secondPath?pressing.findIndex(photo=>photo.src===source.secondPath):-1;
 if(source.secondPath&&secondIndex<0)return;
 const external=galleryIndex<0?urlOf(source.sourceUrl)?.href:undefined;
 if(galleryIndex<0&&!external)return;
 const languages=Object.keys(languageNames).filter(code=>source.text[code]?.length);
 const code=languages.includes(lang)?lang:languages[0]??lang;
 const words=textUi[code];
 const credit=source.author??source.credit?.[code]??sourceCs[record.id]??'Zadní strana obalu';
 return {
  galleryIndex,secondIndex,external,larger:urlOf(source.sourceImageUrl)?.href,
  label:words[source.surface]??words[source.contentType]??words.notes,
  drawing:source.sourceFormat==='publisher'?words.publisher:words.scan,
  credit,session:source.session?.[code],lang:code,languages,notice:source.transcriptionNote?.[code],
  language:words.languages[source.sourceLanguage],kind:source.kind,text:source.text[code]??[]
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

export function readingHead(label,lang,languages=['uk','en']){
 const option=code=>{
  const [short,name]=languageNames[code];
  return `<button type="button" lang="${code}" title="${name}" aria-label="${name}" data-read-lang="${code}" aria-pressed="${lang===code}">${short}</button>`;
 };
 return `<div class="reading-head"><h3 id="album-history-heading">${e(label)}</h3>
   ${languages.length>1?`<div role="group" aria-label="${textUi[lang].language}">${languages.map(option).join('')}</div>`:''}
  </div>`;
}

export function printedHistoryMarkup(printed){
 if(!printed)return '';
 const {lang,kind,credit,language,external,drawing,galleryIndex,secondIndex,larger}=printed;
 const words=textUi[lang];
 const scan=(index,label)=>`<button type="button" class="printed-history-source" data-booklet-photo="${index}">${e(label)}</button>`;
 const links=[external?anchor(external,drawing,'data-online-sleeve '):scan(galleryIndex,drawing)];
 if(secondIndex>=0)links.push(scan(secondIndex,words.second));
 if(larger)links.push(anchor(larger,words.large));
 const notice=kind==='partial'?words.partial:printed.notice;
 return `<article class="printed-history" data-reading="${kind}" lang="${lang}">
   <div class="printed-history-body" lang="${lang}">
    ${readingHead(printed.label,lang,printed.languages)}
    <div class="print-caption">
     <span class="printed-history-type">${e(credit)} · ${e(language)}</span>
     <span class="print-links">${links.join(' · ')}</span>
    </div>
    ${notice?`<p class="print-gap">${e(notice)}</p>`:''}
    ${printed.text.map(paragraph=>`<p>${e(paragraph)}</p>`).join('')}
   </div>
  </article>`;
}

// One companion keeps the collection's listening cues apart from the author's text.
export function bookletMarkup(record,lang,notes='',printed){
 const d=editorialFor(record,lang);
 if(!d&&!notes)return '';
 const m=d?.media,c=d?.cue,uk=lang==='uk';
 const cue=c?`<div class="listening-cue"><strong class="editorial-cue">${e(c.position)} · ${e(c.track)}</strong><p>${e(c.note)}</p>
  ${m?`<div class="editorial-media">${anchor(m.url,m.title,`data-editorial-media="${e(m.kind)}" `)}<small>${e(pick(mediaLabels[m.kind],lang))} · ${e(m.context)}</small></div>`:''}
 </div>`:'';
 return `<details class="album-booklet" id="album-booklet" lang="${lang}" data-booklet-source="${printed?'pressing':'editorial'}">
  <summary>${uk?'Під час прослуховування':'While listening'}</summary>
  <div class="listening-text">
   ${cue}
   ${d?`<h4 id="booklet-title">${e(d.title)}</h4>${d.story.map(p=>`<p>${e(p)}</p>`).join('')}`:''}
   ${notes}
   ${d?.sources.length?`<div class="editorial-sources">${d.sources.map(item=>anchor(item.url,item.label)).join(' · ')}</div>`:''}
  </div>
 </details>`;
}

export function creditsMarkup(record,lang,printed,facts='',sources=''){
 const rows=credits[record.id]??[];
 const note=lang==='cs'?detailsCs[record.id]:pressingDetails[record.id]?.[lang==='uk'?1:0];
 const role=(en,uk)=>lang==='cs'?rolesCs[en]:lang==='uk'?uk:en;
 // Printed session lists already credit the artists and engineers.
 const session=printed?.session;
 const showRows=!session&&rows.length&&!(record.id===773190&&printed?.kind==='translation');
 return `<details class="release-credits edition-facts" lang="${lang}">
  <summary>${textUi[lang].edition}</summary>
  ${facts}
  ${session?`<div class="session-print">${session.map(p=>`<p>${e(p)}</p>`).join('')}</div>`:''}
  ${note?`<p>${e(note)}</p>`:''}
  ${showRows?`<dl>${rows.map(([en,uk,names])=>`<div><dt>${e(role(en,uk))}</dt><dd>${e(names)}</dd></div>`).join('')}</dl>`:''}
  ${sources||anchor(record.url,'Discogs')}
 </details>`;
}
