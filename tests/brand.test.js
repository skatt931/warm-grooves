import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {brandMarkup,collectionHome,grooveMark} from '../src/brand.js';
test('the record mark links to the deployment root, not a dead hash',()=>{
 const url='https://owner.github.io/warm-grooves/?shelf=last-tram&preview=true#record-1880076';
 assert.equal(collectionHome(url),'/warm-grooves/?preview=true');
 assert.match(brandMarkup(url,'uk'),/aria-label="Warm Grooves · До колекції"/);
 assert.match(brandMarkup(url,'en'),/href="\/warm-grooves\/\?preview=true"/);
});
test('browser and installed brand use the same drawing',()=>{
 const icon=readFileSync(new URL('../public/icon.svg',import.meta.url),'utf8');
 assert.ok(icon.includes(grooveMark));
});
