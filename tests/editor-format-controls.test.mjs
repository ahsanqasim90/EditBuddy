import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=readFileSync(new URL('../public/editor/app.js',import.meta.url),'utf8');
const html=readFileSync(new URL('../public/editor/index.html',import.meta.url),'utf8');
const css=readFileSync(new URL('../public/editor/style.css',import.meta.url),'utf8');

test('bold italic and underline controls remain enabled and support global formatting',()=>{
 assert.match(source,/\$\(id\)\.disabled=false/);
 assert.doesNotMatch(source,/\$\(id\)\.disabled=!captionSelected/);
 assert.match(source,/formatting\[key\]=!formatting\[key\]/);
 assert.match(source,/partFormatting:styles/);
});

test('position propagation and finishing controls are wired into the renderer',()=>{
 assert.match(source,/applyPositionToAll/);
 assert.match(source,/for\(const start of starts\)setCuePosition/);
 assert.match(html,/id="glowStrength" type="range" min="1" max="100"/);
 assert.match(html,/id="strokeWidth" type="range" min="1" max="100"/);
 assert.match(html,/id="shadowStrength" type="range" min="1" max="100"/);
 assert.match(source,/glow:\$\('glowEnabled'\)\.checked\?Number\(\$\('glowStrength'\)\.value\)\*\.45:0/);
 assert.match(source,/glowColor:\$\('glowColor'\)\.value/);
 assert.match(source,/stroke:\$\('strokeEnabled'\)\.checked\?Number\(\$\('strokeWidth'\)\.value\)\*\.12:0/);
 assert.match(source,/strokeColor:\$\('strokeColor'\)\.value/);
 assert.match(source,/shadow:\$\('shadowEnabled'\)\.checked\?Number\(\$\('shadowStrength'\)\.value\)\*\.45:0/);
 assert.match(source,/shadowColor:\$\('shadowColor'\)\.value/);
 assert.match(source,/for\(const id of \['glowEnabled','strokeEnabled','shadowEnabled'\]\)\$\(id\)\.onchange=updateControls/);
});

test('glow stroke and shadow sit beside the preview before the colour picker',()=>{
 const sidebar=html.slice(html.indexOf('class="panel source caption-sidebar"'),html.indexOf('</aside>',html.indexOf('class="panel source caption-sidebar"')));
 const effects=sidebar.indexOf('class="effect-controls caption-effects"');
 const colourPicker=sidebar.indexOf('id="openColourTools"');
 assert.ok(effects>=0&&effects<colourPicker);
 for(const id of ['glowEnabled','strokeEnabled','shadowEnabled'])assert.equal((html.match(new RegExp(`id="${id}"`,'g'))||[]).length,1);
});

test('curated font pairings load and pass separate hero and support faces',()=>{
 const pairOptions=[...html.matchAll(/<option value="pair:[^"]+">/g)];
 assert.equal(pairOptions.length,9);
 assert.match(source,/const fontPairings=Object\.freeze/);
 assert.match(source,/fontPair=fontPairings\[fontChoice\]/);
 assert.match(source,/fontPair,/);
 assert.match(source,/Promise\.all\(\[document\.fonts\.load/);
});

test('hero-support templates expose a readable supporting-text control by default',()=>{
 assert.match(html,/id="supportFontOut">60<\/output><input id="supportFontSize" type="range" min="36" max="96" value="60"/);
 assert.match(source,/\$\('supportFontSize'\)\.value=60/);
 for(const kind of ['property','editorial','shine','urdu-focus','outline-text','blur-reveal','script-contrast','gaming-kinetic','blue-negative','gradient-bay'])assert.match(source,new RegExp(`'${kind}'`));
});

test('quieter placement runs immediately and applies per-phrase X and Y regions',()=>{
 assert.match(html,/class="check-label quiet-position-control"><input id="adaptPosition"/);
 assert.match(source,/\$\('adaptPosition'\)\.onchange=.*\$\('autoDesign'\)\.click\(\)/);
 assert.match(source,/\[24,42,60,76,86\]\.flatMap\(y=>\[27,50,73\]/);
 assert.match(source,/best=\{\.\.\.theme,x,y,score\}/);
 assert.match(source,/useQuietPosition\?defaultPosition:resolveCuePosition/);
 assert.match(source,/Manual caption position selected\. Quieter-position suggestions are off/);
});

test('full transcript and Scrutinize live in a compact on-demand dialog',()=>{
 assert.match(html,/<button id="openTranscript"[^>]*>Open transcript &amp; Scrutinize<\/button>/);
 assert.match(html,/<dialog id="transcriptDialog"[\s\S]*?<section id="fullTranscript"[\s\S]*?id="scrutinizeTranscript"[\s\S]*?<\/section><\/dialog>/);
 assert.match(source,/\$\('openTranscript'\)\.onclick=.*transcriptDialog\.showModal\(\)/);
 assert.match(source,/if\(transcriptDialog\.open\)transcriptDialog\.close\(\);scrutinyDialog\.showModal\(\)/);
});

test('preview well fits the complete canvas within short viewports without changing its ratio',()=>{
 assert.match(css,/\.preview-well\{height:clamp\(360px,calc\(100dvh - 210px\),560px\)/);
 assert.match(css,/\.preview-well canvas\{[^}]*width:auto;height:auto;max-width:100%;max-height:100%/);
});

test('upload clears demo text and automatically creates voice-synced captions',()=>{
 assert.match(source,/transcriptSource='pending';captions=\[\]/);
 assert.match(source,/if\(backendConfigured\)void transcribeUpload\(\)/);
 assert.match(source,/if\(backendConfigured&&uploadedFile&&transcriptSource==='pending'&&!transcribing\)void transcribeUpload\(\)/);
 assert.match(source,/captions=applyRoman\(data\.captions,latinOutput\(\)\)/);
});
