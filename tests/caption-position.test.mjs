import test from 'node:test';
import assert from 'node:assert/strict';
import {setCuePosition,setCuePartPosition,resolveCuePosition,resolveCuePartPositions} from '../public/editor/caption-position.js';

test('moving one caption does not change any other caption position',()=>{
 const placements=new Map(),defaults={x:50,y:65};
 setCuePosition(placements,'caption-a',28,42);
 assert.deepEqual(resolveCuePosition(placements,'caption-a',defaults),{x:28,y:42});
 assert.deepEqual(resolveCuePosition(placements,'caption-b',defaults),defaults);
});

test('caption positions are clamped without mutating global defaults',()=>{
 const placements=new Map(),defaults={x:50,y:65};
 setCuePosition(placements,'caption-a',-15,140);
 assert.deepEqual(resolveCuePosition(placements,'caption-a',defaults),{x:0,y:100});
 assert.deepEqual(defaults,{x:50,y:65});
});

test('part offsets remain isolated while inheriting template defaults',()=>{
 const placements=new Map(),defaults={main:{x:0,y:0},lead:{x:-2,y:1}};
 setCuePartPosition(placements,'caption-a','main',5,-3);
 assert.deepEqual(resolveCuePartPositions(placements,'caption-a',defaults),{main:{x:5,y:-3},lead:{x:-2,y:1}});
 assert.deepEqual(resolveCuePartPositions(placements,'caption-b',defaults),defaults);
});
