import test from 'node:test';
import assert from 'node:assert/strict';
import {analyzeTranscript,applyScrutiny,editedDuration,normalizeCuts,remapCaptions} from '../public/editor/scrutinize.js';

const captions=[{
 text:'So um today today we launch',start:0,end:4,
 words:[{text:'So',start:0,end:.3},{text:'um',start:.4,end:.7},{text:'today',start:.8,end:1.2},{text:'today',start:1.3,end:1.7},{text:'we',start:2.8,end:3},{text:'launch',start:3.1,end:4}]
}];

test('detects filler, repeated word and long pause',()=>{
 const issues=analyzeTranscript(captions);
 assert.deepEqual(new Set(issues.map(issue=>issue.type)),new Set(['filler','repeat','pause']));
});

test('applies selected word and pause cuts while keeping transcript words in order',()=>{
 const issues=analyzeTranscript(captions);
 const result=applyScrutiny(captions,issues,new Set(),4);
 assert.equal(result.captions[0].text,'So today we launch');
 assert.ok(result.cuts.length>=2);
 assert.ok(editedDuration(4,result.cuts)<4);
 const mapped=remapCaptions(result.captions,result.cuts);
 assert.equal(mapped[0].start,0);
 assert.ok(mapped[0].end<4);
});

test('merges overlapping cuts and removes a manually selected line',()=>{
 assert.deepEqual(normalizeCuts([{start:1,end:2},{start:1.9,end:3}],5).map(({start,end})=>({start,end})),[{start:1,end:3}]);
 const result=applyScrutiny(captions,[],new Set([0]),4);
 assert.equal(result.captions.length,0);
 assert.deepEqual(result.cuts.map(({start,end})=>({start,end})),[{start:0,end:4}]);
});
