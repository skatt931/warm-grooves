import test from 'node:test';
import assert from 'node:assert/strict';
import {horizontalWheelDirection, crateKeyDirection, recordIdFromHash, focusableSectionForRatio} from '../src/navigation.js';
test('only deliberate horizontal wheel changes the record',()=>{
 assert.equal(horizontalWheelDirection({deltaX:3,deltaY:84}),0);
 assert.equal(horizontalWheelDirection({deltaX:50,deltaY:44}),0);
 assert.equal(horizontalWheelDirection({deltaX:-70,deltaY:4}),-1);
 assert.equal(horizontalWheelDirection({deltaX:70,deltaY:4,ctrlKey:true}),0);
});
test('arrow shortcuts require crate intent, never take vertical arrows',()=>{
 assert.equal(crateKeyDirection({key:'ArrowDown'},true),0);
 assert.equal(crateKeyDirection({key:'ArrowRight'},false),0);
 assert.equal(crateKeyDirection({key:'ArrowRight'},true),1);
 assert.equal(crateKeyDirection({key:'ArrowLeft',shiftKey:true},true),0);
});
test('direct links accept only the documented numeric release format',()=>{
 assert.equal(recordIdFromHash('#record-773190'),773190);
 for(const hash of ['#from-my-shelf','#773190','#record-7abc','#record-0','#record-1e4',''])assert.equal(recordIdFromHash(hash),0);
});
test('section tracking chooses the last heading passed, not a future section',()=>{
 assert.equal(focusableSectionForRatio([['album-photos',620],['album-history',132],['album-tracks',2500]],200),'album-history');
 assert.equal(focusableSectionForRatio([['album-photos',300],['album-history',400]],200),null);
});
