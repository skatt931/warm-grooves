import assert from 'node:assert/strict';
import test from 'node:test';
import {offlinePlan, runtimeEvictions} from '../scripts/offline-policy.js';

test('shell plan includes the catalogue, covers and thumbnails but omits full-size gallery/archive',()=>{
 const inputs=['index.html','assets/app.js','collection.json','gallery.json','archive.json','covers/a.jpg','thumbs/gallery/a.jpg','thumbs/archive/b.png','gallery/a.jpg','archive/b.png','tracklist-supplements.json','sw.js'];
 const result=offlinePlan(inputs,{'collection.json':'collection.json?v=9','gallery.json':'gallery.json?v=3'});
 assert.deepEqual(result.shell,['./','./archive.json','./assets/app.js','./collection.json?v=9','./covers/a.jpg','./gallery.json?v=3','./index.html','./thumbs/archive/b.png','./thumbs/gallery/a.jpg']);
 assert.deepEqual(result.full,['archive/b.png','gallery/a.jpg']);
});

test('runtime evicts oldest entries for count and byte limits',()=>{
 const queue=[{key:'a',bytes:8},{key:'b',bytes:4},{key:'c',bytes:3}];
 assert.deepEqual(runtimeEvictions(queue,3,11),['a']);
 assert.deepEqual(runtimeEvictions(queue,1,100),['a','b']);
 assert.deepEqual(runtimeEvictions(queue,3,20),[]);
});
