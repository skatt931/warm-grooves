import assert from 'node:assert/strict';
import test from 'node:test';
import {inspectCatalogue} from '../scripts/validate-catalogue.js';
import {probeExternalLink} from '../scripts/audit-links.js';

test('catalogue audit reports duplicate IDs, orphaned photos and missing path',()=>{
 const plan=inspectCatalogue({records:[{id:2,cover:'/covers/a.jpg'},{id:2,cover:'/covers/missing.jpg'}],galleries:{2:[{src:'/gallery/a.jpg'}],4:[{src:'/gallery/b.jpg'}]},archives:{2:[{src:'/archive/a.png'}]},isFile: path=>!path.includes('missing')});
 assert.equal(plan.errors.length,3);
 assert.match(plan.errors.join(' '),/Duplicate release ID: 2.*Missing local.*Unknown release ID 4/s);
 assert.deepEqual(plan.photoFiles,['archive/a.png','gallery/a.jpg','gallery/b.jpg']);
});

test('link audit confirms 404/410 directly and treats blocks and temporary failures separately',async()=>{
 const probe=(status,method='HEAD')=>async (_url,opts)=>{
  assert.equal(opts.redirect,'manual');
  return new Response(null,{status:opts.method==='HEAD'?status[0]:status[1]});
 };
 assert.deepEqual(await probeExternalLink('https://example.com/a',{fetchImpl:probe([404,410])}),{status:'dead',code:410});
 assert.deepEqual(await probeExternalLink('https://example.com/a',{fetchImpl:probe([404,200])}),{status:'ok',code:200});
 assert.deepEqual(await probeExternalLink('https://example.com/a',{fetchImpl:probe([405,403])}),{status:'blocked',code:403});
 assert.deepEqual(await probeExternalLink('https://example.com/a',{fetchImpl:probe([503,503])}),{status:'unknown',code:503});
 assert.equal((await probeExternalLink('https://example.com/a',{fetchImpl:async()=>{throw Error('offline')}})).status,'unknown');
});
