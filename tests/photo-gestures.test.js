import test from 'node:test';
import assert from 'node:assert/strict';
import {fitPhotoTransform,zoomPhotoAt} from '../src/photo-gestures.js';

const stage={width:400,height:500},image={width:380,height:300};
test('fit always centers; zoom pan cannot reveal artificial blank borders',()=>{
 assert.deepEqual(fitPhotoTransform({scale:1,x:300,y:-350},stage,image),{scale:1,x:0,y:0});
 assert.deepEqual(fitPhotoTransform({scale:2,x:999,y:-999},stage,image),{scale:2,x:180,y:-50});
 assert.deepEqual(fitPhotoTransform({scale:2,x:60,y:-99},stage,{width:380,height:200}),{scale:2,x:60,y:0});
});
test('zoom retains the inspected local image point when not constrained by bounds',()=>{
 assert.deepEqual(zoomPhotoAt({scale:1,x:0,y:0},2,{x:40,y:20},{x:40,y:20},stage,image),{scale:2,x:-40,y:-20});
 assert.deepEqual(zoomPhotoAt({scale:1,x:0,y:0},2,{x:40,y:20},{x:75,y:25},stage,image),{scale:2,x:-5,y:-15});
});
