import test from 'node:test';
import assert from 'node:assert/strict';
import {matchLyrics,songInfo,trackMarkup} from '../src/lyrics.js';

test('lookup respects bilingual labels and collection artists',()=>{
 const song=(artist,title)=>songInfo({artist,title:'Album'},{title});
 assert.equal(song('Pink Floyd','Time = Čas').title,'Time');
 assert.equal(song('Madonna',"Papa Don't Preach (Táto, Nekaž!)").title,"Papa Don't Preach");
 assert.equal(song('Pink Floyd','Another Brick In The Wall (Part 2)').title,'Another Brick In The Wall (Part 2)');
 assert.deepEqual(song('Various','The Bee Gees — The Woman In You'),{artist:'Bee Gees',title:'The Woman In You',album:'Album'});
 assert.deepEqual(song('Дип Пёрпл','Черная Ночь = Black Night'),{artist:'Deep Purple',title:'Black Night',album:'Album'});
});
test('lyrics require the same artist and song and prefer the requested album',()=>{
 const song={artist:'Artist',title:'Song',album:'Album'};
 const base={artistName:'ARTIST',trackName:'Song',albumName:'Album',plainLyrics:'Expected'};
 assert.equal(matchLyrics(song,[{...base,artistName:'Other'},{...base,trackName:'Song 2'}]),null);
 assert.equal(matchLyrics(song,[{...base,plainLyrics:'Other',albumName:'Live'},base]).lines,'Expected');
 assert.equal(matchLyrics(song,[{...base,plainLyrics:'',syncedLyrics:'[01:23.0]One\n[01:25.04]Two'}]).lines,'One\nTwo');
 assert.equal(matchLyrics(song,[{...base,plainLyrics:null}]),null);
 assert.ok(matchLyrics(song,[{...base,plainLyrics:null,instrumental:true}]));
});
test('the track list keeps original titles and escapes catalogue text',()=>{
 const html=trackMarkup({tracks:[{title:'<test> = Čas',position:'A4'}]},'uk','Треки й тексти');
 assert.ok(html.includes('&lt;test&gt; = Čas'));
 assert.ok(html.includes('Тексти пісень'));
 assert.ok(!html.includes('<test>'));
});
