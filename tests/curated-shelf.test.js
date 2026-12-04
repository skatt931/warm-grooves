import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {filmShelf,curatedShelf,shelfIdFromUrl,curatedShelfMarkup} from '../src/curated-shelf.js';
const records=JSON.parse(readFileSync(new URL('../public/collection.json',import.meta.url)));
test('Cinema shelf includes six unique physical catalogue releases, led by I Robot',()=>{
 const uk=filmShelf(records,'uk');
 assert.equal(uk.title,'Кіно без екрана');
 assert.equal(uk.items.length,6);
 assert.equal(uk.items[0].record.id,773190);
 assert.equal(new Set(uk.items.map(x=>x.record.id)).size,6);
 assert.ok(uk.items.every(x=>x.note.length>15));
 assert.equal(filmShelf(records,'en').title,'Cinema without a screen');
 assert.equal(filmShelf([],'uk').items.length,0);
});

test('three curated shelves retain distinct bilingual identities and physical pressings',()=>{
 const ids=['cinema','last-tram','crossing-borders'];
 for(const id of ids){
  const ua=curatedShelf(records,'uk',id);
  const en=curatedShelf(records,'en',id);
  assert.equal(ua.id,id);
  assert.notEqual(ua.title,en.title);
  assert.ok(ua.items.length>=4&&ua.items.length<=6);
  assert.equal(new Set(ua.items.map(({record})=>record.id)).size,ua.items.length);
  assert.deepEqual(ua.items.map(({record})=>record.id),en.items.map(({record})=>record.id));
  assert.ok(ua.items.every(({note})=>note.length>20));
 }
 assert.notEqual(curatedShelf(records,'uk','last-tram').items[0].record.id,773190);
});

test('direct shelf routes survive the record hash; invalid and missing IDs resolve to cinema',()=>{
 assert.equal(shelfIdFromUrl({search:'?shelf=last-tram',hash:'#record-4492798'}),'last-tram');
 assert.equal(shelfIdFromUrl({search:'?shelf=crossing-borders',hash:'#from-my-shelf'}),'crossing-borders');
 assert.equal(shelfIdFromUrl({search:'?shelf=unknown'}),'cinema');
 assert.equal(shelfIdFromUrl({search:''}),'cinema');
 const markup=curatedShelfMarkup(records,'uk','last-tram',()=>'',{search:'?ref=friend&shelf=last-tram'});
 assert.match(markup,/id="from-my-shelf"/);
 assert.match(markup,/data-curated-shelf="last-tram"/);
 assert.match(markup,/\bref=friend&amp;shelf=cinema#from-my-shelf/);
 assert.equal((markup.match(/aria-current="true"/g)||[]).length,1);
 assert.match(markup,/4492798/);
 assert.doesNotMatch(markup,/773190/);
});
