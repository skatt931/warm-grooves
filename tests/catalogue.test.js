import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {filterRecords,nextIndex,escapeHtml,safeUrl,markdown} from '../src/catalogue.js';
import {moods} from '../src/moods.js';
const records=JSON.parse(readFileSync(new URL('../public/collection.json',import.meta.url)));
const additions=[32903040,6290873,2397207,26595347,7460489,6766666,2754465,11019307,13289122,9020930];
test('all pressings have local covers, bilingual notes, metadata and tracks',()=>{
 assert.equal(records.length,68);
 assert.equal(new Set(records.map(r=>r.id)).size,records.length);
 for(const r of records){
  assert.ok(existsSync(new URL('../public'+r.cover,import.meta.url)),r.title);
  for(const lang of ['Uk','En']){
   assert.ok(r[`summary${lang}`]?.length>30,`${r.title} summary ${lang}`);
   for(const key of ['artist','genre'])assert.ok(r[`sections${lang}`][key]?.length>60,`${r.title} ${key} ${lang}`);
  }
  assert.ok(r.tracks.length>0,r.title);
  for(const track of r.tracks)assert.ok(track.title.length>0,`${r.title}: ${track.position}`);
  assert.ok(r.label);assert.ok(r.format);
 }
});
test('each newly added Discogs edition has an individual bilingual study and named sources',()=>{
 for(const id of additions){
  const record=records.find(r=>r.id===id);
  assert.ok(record,`Missing Discogs release ${id}`);
  for(const key of ['artist','history','making','genre','listening','edition']){
   for(const lang of ['Uk','En'])assert.ok(record[`sections${lang}`][key]?.length>60,`${id} ${key} ${lang}`);
  }
  assert.ok(Object.keys(record.sourceTitles).length>=2,`Sources for ${id}`);
 }
});
test('case-insensitive English and Ukrainian search and whitespace',()=>{assert.equal(filterRecords(records,{query:'  pInK FlOyD  '}).length,3);assert.equal(filterRecords(records,{query:'ПАЛІНДРОМ'}).length,1);assert.equal(filterRecords(records,{query:'nonexistent12345'}).length,0);});
test('format, genre and search combine, and do not mutate the catalogue',()=>{assert.equal(filterRecords(records,{format:'single'}).length,4);const rs=filterRecords(records,{query:'Yes',genre:'Prog Rock'});assert.ok(rs.length>0);assert.ok(rs.every(r=>r.genres.includes('Prog Rock')));const initial=records.map(r=>r.id);filterRecords(records,{sort:'artist'});assert.deepEqual(records.map(r=>r.id),initial);});
test('year ordering is descending and deterministic',()=>{const sorted=filterRecords(records,{sort:'year'});const years=sorted.map(r=>Number(r.original.match(/\d{4}/)?.[0])||0);assert.deepEqual(years,[...years].sort((a,b)=>b-a));});
test('each pressing belongs to one named mood and mood sorting keeps each shelf together',()=>{
 const order=Object.keys(moods);
 assert.deepEqual(new Set(records.map(r=>r.mood)),new Set(order));
 const sorted=filterRecords(records,{sort:'mood'});
 assert.deepEqual([...new Set(sorted.map(r=>r.mood))],order);
 assert.equal(sorted.length,records.length);
 for(const mood of order){
  const shelf=filterRecords(records,{mood,sort:'mood'});
  assert.deepEqual(shelf,sorted.filter(r=>r.mood===mood));
  assert.deepEqual(shelf.map(r=>r.artist),shelf.map(r=>r.artist).sort((a,b)=>a.localeCompare(b)));
 }
 assert.deepEqual(filterRecords(records,{mood:'winter',query:'Bublé'}).map(r=>r.id),[6290873]);
 assert.equal(filterRecords(records,{mood:'swing',query:'Bublé'}).length,0);
});
test('carousel wraps in either direction and handles empty results',()=>{assert.equal(nextIndex(57,1,58),0);assert.equal(nextIndex(0,-1,58),57);assert.equal(nextIndex(0,1,0),0);assert.equal(nextIndex(0,58,58),0);});
test('source Markdown cannot inject active HTML or unsafe URLs',()=>{assert.equal(escapeHtml('<script>"&'), '&lt;script&gt;&quot;&amp;');assert.equal(safeUrl('javascript:alert(1)'),'#');assert.equal(safeUrl('https://discogs.com/'),'https://discogs.com/');assert.ok(!markdown('<img src=x onerror=alert(1)>').includes('<img'));assert.ok(markdown('[Discogs](https://discogs.com/)').includes('rel="noopener noreferrer"'));});
test('known multiline and timed tracklists survive import',()=>{const robot=records.find(r=>r.number===19);assert.equal(robot.tracks[0].title,'I Robot');assert.equal(robot.tracks[0].duration,'6:06');const soundtrack=records.find(r=>r.number===24);assert.equal(soundtrack.tracks.length,12);assert.ok(soundtrack.tracks[0].title.includes('The Woman In You'));});
test('PWA manifest has installable local icons',()=>{const manifest=JSON.parse(readFileSync(new URL('../public/manifest.webmanifest',import.meta.url)));assert.equal(manifest.display,'standalone');for(const i of manifest.icons)assert.ok(existsSync(new URL(i.src,new URL('../public/',import.meta.url))));});
test('artist and album headings match the supplied catalogue exactly',()=>{const source=readFileSync(new URL('../vinyl_collection.md',import.meta.url),'utf8');const headings=[...source.matchAll(/^### (\d+)\. (.*?) — (.*?)$/gm)];assert.equal(headings.length,records.length);for(const [,n,artist,title]of headings){const r=records[Number(n)-1];assert.equal(r.title,title);assert.equal(r.artist,artist.replace(/\*+$/,''));}});
test('each release has local artwork with source provenance',()=>{const galleries=JSON.parse(readFileSync(new URL('../public/gallery.json',import.meta.url)));assert.equal(Object.keys(galleries).length,records.length);for(const r of records){const photos=galleries[r.id];assert.ok(photos?.length>=(additions.includes(r.id)?1:2),r.title);for(const photo of photos){assert.ok(existsSync(new URL('../public'+photo.src,import.meta.url)),photo.src);assert.equal(new URL(photo.source).protocol,'https:');assert.equal(photo.releaseUrl,r.url);if(photo.kind==='artwork')assert.ok(photo.credit,photo.src);}}});
test('artist archives have local files, dates, distinct provenance and licenses',()=>{const archive=JSON.parse(readFileSync(new URL('../public/archive.json',import.meta.url)));assert.ok(Object.keys(archive).length>=40);for(const [id,photos]of Object.entries(archive)){assert.ok(records.some(r=>String(r.id)===id));for(const photo of photos){assert.ok(existsSync(new URL('../public'+photo.src,import.meta.url)));assert.equal(photo.kind,'archive');assert.ok(photo.caption);assert.ok(photo.license);assert.ok(photo.source.startsWith('https://commons.wikimedia.org/'));}}assert.equal(archive['12112689'][0].date,'1998');});
test('the default shelf sorts by artist and then title with an unchanged original-order option',()=>{
 const alphabetical=filterRecords(records);
 assert.deepEqual(alphabetical,filterRecords(records,{sort:'artist'}));
 assert.equal(alphabetical[0].artist,'Віктор Морозов');
 const collator=new Intl.Collator('uk',{sensitivity:'base',numeric:true});
 for(let i=1;i<alphabetical.length;i++){
  const a=alphabetical[i-1],b=alphabetical[i];
  assert.ok((collator.compare(a.artist,b.artist)||collator.compare(a.title,b.title)||a.number-b.number)<=0);
 }
 assert.deepEqual(filterRecords(records,{sort:'collection'}),records);
});
