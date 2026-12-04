import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {filmShelf} from '../src/curated-shelf.js';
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
