import {reduced} from './experience.js';
import {escapeHtml as e} from './catalogue.js';

const copy={
 en:{lyrics:'Lyrics',loading:'Looking up lyrics…',instrumental:'Instrumental',missing:'No matching lyrics found.',offline:'Connect to the internet to read lyrics.',error:'Lyrics are unavailable right now.',retry:'Try again',search:'Search on Genius'},
 uk:{lyrics:'Тексти пісень',loading:'Шукаємо текст…',instrumental:'Інструментальна композиція',missing:'Текст цієї пісні не знайдено.',offline:'Для перегляду тексту потрібен інтернет.',error:'Зараз не вдається завантажити текст.',retry:'Спробувати ще раз',search:'Пошук на Genius'}
};

// Several pressings print two languages on the label. Only change the lookup,
// preserving the catalogue's original spelling and track numbers in the reader.
export function songInfo(record,track){
 let artist=record.artist.replace(/ \(\d+\)$/,'');
 let title=track.title.trim();
 if(artist==='Various'&&title.includes(' — '))[artist,title]=title.split(' — ',2);
 const names=title.split(/\s+=\s+/);
 if(artist==='Дип Пёрпл'){
  artist='Deep Purple';
  title=names.at(-1);
 }else title=names[0];
 if(['The Police','Madonna'].includes(artist))title=title.replace(/\s+\([^()]*\)$/,'');
 if(artist==='Barış Manço / Kurtalan Ekspres')artist='Barış Manço';
 if(artist==='The Bee Gees')artist='Bee Gees';
 return {artist,title,album:record.title};
}

function key(text){
 return String(text??'').split('\0')[0].normalize('NFKD').toLowerCase()
  .replace(/&/g,'and').replace(/[^\p{L}\p{N}]/gu,'');
}
const trackKey=title=>key(String(title).replace(/\s*(?:-|\()\s*(?:\d{4} )?remaster(?:ed)?(?: \d{4})?\)?$/i,''));

// Search can return covers, similarly named songs and live versions. Only show
// matching artists and songs, preferring the requested album and plain text.
export function matchLyrics(song,results){
 const artist=key(song.artist),title=trackKey(song.title),album=key(song.album);
 let best=null,score=0;
 for(const hit of results){
  if(key(hit?.artistName)!==artist||trackKey(hit.trackName)!==title)continue;
  const lines=hit.plainLyrics?.trim()||hit.syncedLyrics?.replace(/^(?:\[\d+:\d+(?:\.\d+)?\]\s*)+/gm,'').trim();
  if(!lines&&!hit.instrumental)continue;
  const rank=(key(hit.albumName)===album?4:0)+(lines?2:1);
  if(rank>score){
   score=rank;
   best={lines};
  }
 }
 return best;
}

export function trackMarkup(record,lang,heading){
 const label=copy[lang].lyrics;
 const rows=record.tracks.map((track,index)=>'<li><details class="song" data-song="'+index+'">'+
  '<summary aria-label="'+e(track.position+' · '+track.title+' · '+label)+'">'+
  '<span class="track-position">'+e(track.position)+'</span><span>'+e(track.title)+'</span>'+
  '<span class="duration">'+e(track.duration)+'</span></summary>'+
  '<div class="lyrics" aria-live="polite"></div></details></li>');
 return '<h3 class="track-heading">'+e(heading)+'<span>'+rows.length+'</span></h3>'+
  '<ol class="tracklist">'+rows.join('')+'</ol>';
}

export function wireLyrics(dialog,record,lang){
 const words=copy[lang];
 const pending=new Map();
 function stop(row){
  pending.get(row)?.abort();
  pending.delete(row);
 }
 async function read(row){
  const panel=row.querySelector('.lyrics');
  if(panel.dataset.loaded||pending.has(row))return;
  const song=songInfo(record,record.tracks[row.dataset.song]);
  const request=new AbortController();
  pending.set(row,request);
  panel.textContent=words.loading;
  panel.setAttribute('aria-busy','true');
  const timeout=setTimeout(()=>request.abort(),10000);
  try{
   const query=new URLSearchParams({artist_name:song.artist,track_name:song.title});
   const response=await fetch('https://lrclib.net/api/search?'+query,{
    signal:request.signal,credentials:'omit',referrerPolicy:'no-referrer'
   });
   if(!response.ok)throw Error('Lyrics lookup failed');
   const result=matchLyrics(song,await response.json());
   if(pending.get(row)!==request)return;
   panel.textContent=result?(result.lines||words.instrumental):words.missing;
   if(result){
    panel.dataset.loaded='true';
    panel.classList.toggle('has-verse',!!result.lines);
    const credit=document.createElement('a');
    credit.textContent='LRCLIB';
    credit.href='https://lrclib.net/';
    credit.target='_blank';
    credit.rel='noopener noreferrer';
    panel.append(credit);
   }
  }catch{
   if(pending.get(row)!==request)return;
   panel.textContent=navigator.onLine?words.error:words.offline;
   const retry=document.createElement('button');
   retry.type='button';
   retry.textContent=words.retry;
   retry.onclick=()=>{row.querySelector('summary').focus({preventScroll:true});read(row);};
   panel.append(retry);
  }finally{
   clearTimeout(timeout);
   if(pending.get(row)===request){
    pending.delete(row);
    panel.removeAttribute('aria-busy');
   }
  }
  if(!panel.dataset.loaded){
   const link=document.createElement('a');
   link.textContent=words.search;
   link.href='https://genius.com/search?q='+encodeURIComponent(song.artist+' '+song.title);
   link.target='_blank';
   link.rel='noopener noreferrer';
   panel.append(link);
  }
 }
 for(const row of dialog.querySelectorAll('.tracklist .song')){
  row.ontoggle=()=>{
   if(!row.open){stop(row);return;}
   read(row);
   // Keep room for the first lines when opening a song at the foot of the screen.
   const offset=row.getBoundingClientRect().top-dialog.getBoundingClientRect().top;
   if(offset>dialog.clientHeight*.65){
    dialog.scrollBy({top:offset-dialog.clientHeight*.3,behavior:reduced()?'instant':'smooth'});
   }
  };
 }
 return ()=>{for(const row of pending.keys())stop(row);};
}
