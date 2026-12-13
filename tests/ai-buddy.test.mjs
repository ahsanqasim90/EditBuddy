import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {answerBuddy,buddyInventory,buddyPrompts,buddyPromptsByLanguage} from '../public/editor/ai-buddy-knowledge.js';

const html=readFileSync(new URL('../public/editor/index.html',import.meta.url),'utf8');
const chatScript=readFileSync(new URL('../public/editor/ai-buddy.js',import.meta.url),'utf8');

test('AI Buddy is present with FAQs and a caption-only scope',()=>{
 for(const id of ['aiBuddySpotlight','aiBuddyLanguage','aiBuddyLauncher','aiBuddyPanel','aiBuddyMessages','aiBuddyQuick','aiBuddyForm','aiBuddyInput'])assert.match(html,new RegExp(`id="${id}"`));
 assert.ok(buddyPrompts.length>=5);
 assert.ok(buddyPromptsByLanguage.en.length>=5);
 assert.match(html,/<option value="roman-ur" selected>Roman Urdu<\/option><option value="en">English<\/option>/);
 assert.match(html,/existing caption styles and font pairings/i);
 assert.match(html,/YOUR CAPTION ADVISOR/);
 assert.match(html,/Not sure which caption style fits your video\?/);
});

test('AI Buddy answers in the selected English or Roman Urdu language',()=>{
 const english=answerBuddy('dark gaming stream',{},'en');
 assert.match(english.text,/Got it/);
 assert.match(english.effects,/Use Glow/);
 assert.match(english.followUp,/One quick question/);
 const roman=answerBuddy('dark gaming stream',{},'roman-ur');
 assert.match(roman.text,/Samajh gaya/);
 assert.match(roman.followUp,/Aik quick sawal/);
});

test('AI Buddy renders a conversational reply instead of a pointer table',()=>{
 assert.doesNotMatch(chatScript,/createElement\('dl'\)/);
 assert.match(chatScript,/buddy-advice/);
 assert.match(chatScript,/buddy-typing-dots/);
});

test('AI Buddy answers only the specific thing the user asked for',()=>{
 const font=answerBuddy('suggest one best font combo for my podcast video',{},'en');
 assert.equal(font.focus,'font');
 assert.match(font.text,/Coolvetica \+ Poppins/);
 assert.doesNotMatch(font.text,/caption style|palette|stroke|glow|shadow/i);
 assert.equal(font.followUp,undefined);
 const colour=answerBuddy('best color contrast for a gaming video',{},'en');
 assert.equal(colour.focus,'colour');
 assert.match(colour.text,/Ice blue palette/);
 assert.doesNotMatch(colour.text,/font combination|caption style/i);
 const effects=answerBuddy('should I use glow or stroke on a gaming stream?',{},'en');
 assert.equal(effects.focus,'effects');
 assert.match(effects.text,/Glow|glow/);
 assert.doesNotMatch(effects.text,/font combination|caption style|palette/i);
 const style=answerBuddy('best caption style for a podcast',{},'en');
 assert.equal(style.focus,'style');
 assert.match(style.text,/Podcast Pulse/);
 assert.doesNotMatch(style.text,/font combination|palette|stroke|glow|shadow/i);
});

test('every AI Buddy recommendation stays inside the existing editor inventory',()=>{
 const inventory=buddyInventory();
 const queries=['premium skincare on dark footage','cute girly wedding','cyberpunk gaming stream','viral podcast clip','educational tutorial','bright real estate property','fitness motivation','funny meme reaction','cinematic documentary','Urdu interview'];
 for(const query of queries){
  const answer=answerBuddy(query);
  assert.equal(answer.kind,'recommendation',query);
  assert.ok(inventory.styles.includes(answer.style),answer.style);
  assert.ok(inventory.styles.includes(answer.alternative),answer.alternative);
  assert.equal(inventory.pairings[answer.pairingId],answer.pairing);
  assert.match(html,new RegExp(`<option value="${answer.pairingId.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}">`));
 }
});

test('AI Buddy asks for video context and rejects unrelated requests',()=>{
 assert.equal(answerBuddy('Which font should I use?').kind,'question');
 const unrelated=answerBuddy('What is the weather tomorrow?');
 assert.equal(unrelated.kind,'question');
 assert.match(unrelated.text,/sirf captions/i);
});

test('effect advice changes with footage and remains practical',()=>{
 const busy=answerBuddy('busy background podcast clip');
 assert.match(busy.effects,/Glow off/);
 assert.match(busy.effects,/Stroke 10–16/);
 assert.match(busy.effects,/Shadow 18–28/);
 const neon=answerBuddy('neon cyberpunk gaming stream');
 assert.match(neon.effects,/Glow 22–35/);
});
