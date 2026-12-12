import {escapeHtml as e} from './catalogue.js';

export const laterKey='vinyl-listen-later';

export function savedRecords(value,records){
 let ids;
 try{ids=JSON.parse(value);}catch{return [];}
 if(!Array.isArray(ids))return [];
 const catalogue=new Map(records.map(record=>[record.id,record]));
 return [...new Set(ids)].map(id=>catalogue.get(id)).filter(Boolean);
}

export const laterWords={
 en:{later:'Listen later',returnLater:'Back to list',add:'Listen later',remove:'Remove from list',
  up:'Move up',down:'Move down',emptyLater:'Use the bookmark on a record to set it aside for another listen.',
  device:'Saved in this browser',session:'Saved for this session only'},
 uk:{later:'На потім',returnLater:'До списку',add:'Відкласти на потім',remove:'Прибрати зі списку',
  up:'Перемістити вище',down:'Перемістити нижче',emptyLater:'Натисніть закладку біля платівки, щоб відкласти її на потім.',
  device:'Збережено в цьому браузері',session:'Збережено лише на час цього сеансу'}
};

export function laterMarkup(list,{t,icon,cover,persistent}){
 const row=(r,i)=>{
  const control=(name,disabled=false)=>`<button data-order="${name}" ${disabled?'disabled':''} aria-label="${t(name)} · ${e(r.title)}" title="${t(name)}">${icon(name==='remove'?'close':'left')}</button>`;
  return `<li data-entry="${r.id}">
   <button class="later-record" data-record="${r.id}">
    <small>${String(i+1).padStart(2,'0')}</small>${cover(r)}
    <span><strong>${e(r.artist)}</strong>${e(r.title)}</span>
   </button>
   ${control('up',i===0)}${control('down',i===list.length-1)}${control('remove')}
  </li>`;
 };
 return `<div class="later-head">
  <h2 tabindex="-1" id="later-title">${t('later')}</h2>
  ${list.length>1?`<button class="shuffle" data-action="pick-later" aria-label="${t('random')}" title="${t('random')}">${icon('shuffle')}</button>`:''}
  <button class="text-button" data-action="later">${t('back')} ${icon('arrow')}</button>
 </div>
 ${list.length?`<ol>${list.map(row).join('')}</ol><small>${t(persistent?'device':'session')}</small>`:
 `<p>${icon('bookmark')}${t('emptyLater')}</p>`}`;
}
