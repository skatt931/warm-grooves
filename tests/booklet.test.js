import test from 'node:test';
import assert from 'node:assert/strict';
import {bookletMarkup} from '../src/booklet.js';

test('only the I Robot pressing receives a bilingual booklet with sourced content', () => {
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
