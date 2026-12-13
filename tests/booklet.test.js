import test from 'node:test';
import assert from 'node:assert/strict';
import {bookletMarkup,printedSleeveFor,printedHistoryMarkup} from '../src/booklet.js';

test('I Robot keeps its bilingual authored booklet', () => {
  assert.equal(bookletMarkup({id:12112689},'en'), '');
  const uk=bookletMarkup({id:773190},'uk');
  const en=bookletMarkup({id:773190},'en');
  assert.match(uk, /<details[^>]+album-booklet/);
  assert.match(uk, /Голос машини/);
  assert.match(en, /The voice of the machine/);
  assert.match(en, /Abbey Road/);
  assert.match(en, /The Voice/);
  assert.match(en, /the-alan-parsons-project\.com\/i-robot/);
});

test('editorial pilots have distinct visual references, bilingual hooks and one direct contextual link', async () => {
  const {editorialFor,genericMediaSearch}=await import('../src/booklet.js');
  const expected=[
    [773190,0,'studio-audio','B1'], [5581620,1,'archive','A5'],
    [943336,1,'studio-audio','B1'], [1880076,1,'studio-audio','A2'], [26595347,0,'live-video','A2'],
    [13980605,0,'archive','A1']
  ];
  for (const [id,index,kind,position] of expected) for(const lang of ['uk','en']){
    const entry=editorialFor({id},lang);
    assert.ok(entry.hook.length>20);
    assert.ok(entry.albumKey);
    assert.equal(entry.visual.galleryIndex,index);
    assert.equal(entry.media.kind,kind);
    assert.equal(entry.cue.position,position);
    assert.ok(entry.media.context);
    assert.equal(new URL(entry.media.url).protocol,'https:');
    assert.equal(genericMediaSearch(entry.media.url),false);
    const markup=bookletMarkup({id},lang);
    assert.equal((markup.match(/data-editorial-media=/g)||[]).length,1);
    assert.doesNotMatch(markup, /iframe|autoplay/);
    assert.doesNotMatch(markup, /<img|<figure|data-booklet-photo/);
    assert.match(markup, /noopener noreferrer/);
  }
  assert.notEqual(editorialFor({id:5581620},'en').media.url,editorialFor({id:943336},'en').media.url);
  assert.notEqual(editorialFor({id:5581620},'en').albumKey,editorialFor({id:943336},'en').albumKey);
  assert.equal(editorialFor({id:12112689},'en'),undefined);
});

test('legacy generic YouTube and Commons searches disappear without eating direct sources or notes', async () => {
 const {genericMediaSearch,stripGenericMediaSearch}=await import('../src/booklet.js');
 const search='https://www.youtube.com/results?search_query=demo';
 const commons='https://commons.wikimedia.org/w/index.php?search=demo&title=Special%3AMediaSearch&type=image';
 const doc='https://commons.wikimedia.org/wiki/File%3ADemo.jpg';
 const track='https://www.youtube.com/watch?v=8RqihklMmMs';
 const text=`Keep this note.\n\n**Фотографії:**\n\n- [Direct](${doc})\n- [Commons search](${commons})\n\n**Атмосфера епохи з інших джерел:**\n\n- [Watch search](${search})`;
 assert.ok(genericMediaSearch(search));
 assert.ok(genericMediaSearch(commons));
 assert.ok(genericMediaSearch('https://commons.wikimedia.org/wiki/Special:MediaSearch?search=demo'));
 assert.equal(genericMediaSearch(doc),false);
 assert.equal(genericMediaSearch(track),false);
 assert.equal(genericMediaSearch('https://example.com/results?search_query=demo'),false);
 assert.equal(stripGenericMediaSearch(text),`Keep this note.\n\n**Фотографії:**\n\n- [Direct](${doc})`);
});

test('pressing-specific figures and needle cues reference real bundled records', async()=>{
 const {readFile}=await import('node:fs/promises');
 const {editorialFor,validEditorialMedia}=await import('../src/booklet.js');
 const read=(file)=>readFile(new URL('../public/'+file,import.meta.url),'utf8').then(JSON.parse);
 const [catalogue,gallery]=await Promise.all([read('collection.json'),read('gallery.json')]);
 for (const id of [773190,5581620,943336,1880076,26595347,13980605]){
  const record=catalogue.find(x=>x.id===id);
  const dossier=editorialFor(record,'en');
  assert.ok(gallery[id][dossier.visual.galleryIndex].src);
  const track=record.tracks.find(x=>x.position===dossier.cue.position);
  const normalized=title=>title.toLowerCase().replaceAll('’',"'").replaceAll('ı','i').normalize('NFD').replace(/\p{M}/gu,'');
  assert.equal(normalized(track.title.split(' = ')[0]),normalized(dossier.cue.track));
 }
 assert.equal(validEditorialMedia({kind:'live-video',url:'https://www.youtube.com/watch?v=8RqihklMmMs&autoplay=1'}),false);
 assert.equal(validEditorialMedia({kind:'studio-audio',url:'https://www.youtube.com/results?search_query=test'}),false);
 assert.equal(validEditorialMedia({kind:'archive',url:'https://commons.wikimedia.org/%E0%A4%A'}),false);
 assert.equal(validEditorialMedia({kind:'archive',url:'http://example.test/recording'}),false);
});

test('every printed source stays with its own pressing and reading language',async()=>{
 const {readFile}=await import('node:fs/promises');
 const {printedSleeves}=await import('../src/printed-sleeve-data.js');
 const {onlineSleeves}=await import('../src/online-sleeve-data.js');
 const read=file=>readFile(new URL('../public/'+file,import.meta.url),'utf8').then(JSON.parse);
 const [catalogue,gallery]=await Promise.all([read('collection.json'),read('gallery.json')]);
 const counts={reference:0,translation:0,partial:0,editorial:0};
 for(const record of catalogue){
  const id=record.id;
  const item=printedSleeves[id]??onlineSleeves[id];
  const images=gallery[id];
  const uk=printedSleeveFor(record,'uk',images);
  if(!item){
   assert.equal(uk,undefined);
   counts.editorial++;
   continue;
  }
  assert.ok(uk,id);
  counts[uk.kind]++;
  assert.equal(uk.lang,'uk',id);
  if(item.sourcePath){
   const photo=images[uk.galleryIndex];
   assert.ok(photo.kind==='pressing'&&photo.src===item.sourcePath,id);
   await readFile(new URL('../public'+item.sourcePath,import.meta.url));
   const moved=[photo,...images.filter(p=>p!==photo)];
   assert.equal(printedSleeveFor(record,'cs',moved).galleryIndex,0);
   if(!item.sourceUrl)assert.equal(printedSleeveFor(record,'uk',[]),undefined);
  }
  if(item.secondPath){
   assert.equal(images[uk.secondIndex].src,item.secondPath);
   assert.equal(printedSleeveFor(record,'uk',images.filter(p=>p.src!==item.secondPath)),undefined);
  }
  assert.deepEqual(uk.languages,['uk','cs','en'],id);
  for(const lang of uk.languages){
   const printed=printedSleeveFor(record,lang,images);
   assert.equal(printed.lang,lang,id);
   assert.ok(printed.credit&&printed.language,id);
   const html=printedHistoryMarkup(printed);
   assert.match(html,/<article class="printed-history"/);
   assert.doesNotMatch(html,/<details|undefined/);
   assert.ok(html.includes('data-read-lang="'+lang+'" aria-pressed="true"'));
   assert.match(html,/data-booklet-photo=|data-online-sleeve/);
   assert.ok(printed.text.length&&printed.text.every(p=>p.trim()),id);
   if(printed.kind==='partial')assert.match(printed.text.join(' '),/\[…\]/);
   else assert.doesNotMatch(html,/\[…\]/);
   assert.equal(html.includes('class="print-gap"'),printed.kind==='partial'||id===24459266);
   if(lang!=='uk')assert.notDeepEqual(printed.text,uk.text,id);
  }
 }
 assert.equal(counts.reference,34);
 assert.equal(counts.editorial,1);
 assert.equal(counts.translation,31);
 assert.equal(counts.partial,2);
});

test('a verified external photo opens the original without borrowing an unrelated gallery image',async()=>{
 const {printedSleeveFor,printedHistoryMarkup}=await import('../src/booklet.js');
 for(const lang of ['uk','en']){
  const album={id:6766666,title:'Adventní Písně A Koledy',date:'1990',tracks:[]};
  const source=printedSleeveFor(album,lang,[{src:'/covers/unrelated.jpg'}]);
  assert.equal(source.galleryIndex,-1);
  assert.match(source.external,/6766666-1\.jpg\.webp$/);
  assert.match(printedHistoryMarkup(source,lang),/data-online-sleeve href="https:\/\/www\.antikavion\.cz\//);
 }
});

test('label reprints and high-resolution photos are correctly described in the open history',async()=>{
 const {printedSleeveFor,printedHistoryMarkup}=await import('../src/booklet.js');
 const publisher=printedSleeveFor({id:7460489},'uk');
 assert.match(printedHistoryMarkup(publisher,'uk'),/Читати чеський оригінал у видавця/);
 assert.equal(publisher.galleryIndex,-1);
 const elvis=printedSleeveFor({id:1727151},'uk',[{src:'/ignored.jpg'},{src:'/gallery/1727151-2.jpg'}]);
 assert.equal(elvis.galleryIndex,1);
 assert.match(printedHistoryMarkup(elvis,'uk'),/Фото з вищою роздільністю/);
 assert.match(printedHistoryMarkup(elvis,'uk'),/data-booklet-photo="1"/);
});

test('long-form liner notes retain both languages and recording information',async()=>{
 const {printedSleeves}=await import('../src/printed-sleeve-data.js');
 const {readingFor}=await import('../src/readings/index.js');
 for(const [id,count] of [[5041027,13],[2916376,12],[943336,14],[4527412,6],[3765228,8],[3615256,8],[2696919,8],[6236802,18],[1880076,9],[444014,8]]){
  const sleeve=readingFor(id,printedSleeves[id]);
  assert.equal(sleeve.kind,'translation');
  for(const lang of ['en','uk','cs']){
   assert.ok(sleeve.text[lang].length>=count,id);
   if(id===5041027)assert.match(sleeve.session[lang].join(' '),/BWV 582/);
   if(id===4527412)assert.match(sleeve.session[lang].join(' '),/Abbey Road/);
  }
 }
});

test('pressing credits are localized, attributed, and separate from printed sessions',async()=>{
 const {readFile}=await import('node:fs/promises');
 const {creditsMarkup}=await import('../src/booklet.js');
 const {credits}=await import('../src/pressing-credits.js');
 const {pressingDetails}=await import('../src/pressing-details.js');
 const catalogue=JSON.parse(await readFile(new URL('../public/collection.json',import.meta.url),'utf8'));
 for(const key of new Set([...Object.keys(credits),...Object.keys(pressingDetails)])){
  const record=catalogue.find(r=>r.id===Number(key));
  assert.equal(new URL(record.url).pathname.split('/')[2].split('-')[0],key);
  for(const row of credits[key]??[]){
   assert.equal(row.length,3);
   assert.ok(row.every(text=>text.trim().length),key);
  }
  for(const lang of ['uk','en','cs']){
   const html=creditsMarkup(record,lang);
   assert.match(html,/www\.discogs\.com\/release\//);
   assert.doesNotMatch(html,/undefined/);
   assert.ok(html.includes('lang="'+lang+'"'));
  }
 }
});
