import {answerBuddy,buddyPromptsByLanguage} from './ai-buddy-knowledge.js';

const launcher=document.getElementById('aiBuddyLauncher');
const spotlight=document.getElementById('aiBuddySpotlight');
const panel=document.getElementById('aiBuddyPanel');
const close=document.getElementById('aiBuddyClose');
const messages=document.getElementById('aiBuddyMessages');
const quick=document.getElementById('aiBuddyQuick');
const form=document.getElementById('aiBuddyForm');
const input=document.getElementById('aiBuddyInput');
const languageSelect=document.getElementById('aiBuddyLanguage');
const languageKey='xenvora-ai-buddy-language';
let language=localStorage.getItem(languageKey)==='en'?'en':'roman-ur';
let context={language};
let replying=false;

function bubble(role){
 const item=document.createElement('article');
 item.className=`buddy-message ${role}`;
 item.setAttribute('aria-label',role==='assistant'?'AI Buddy':'You');
 if(role==='assistant'){
  const speaker=document.createElement('div');speaker.className='buddy-speaker';
  const mark=document.createElement('span');mark.textContent='AI';
  const name=document.createElement('strong');name.textContent='AI Buddy';
  speaker.append(mark,name);item.append(speaker);
 }
 return item;
}

function addText(role,text){
 const item=bubble(role),copy=document.createElement('p');
 copy.textContent=text;item.append(copy);messages.append(item);messages.scrollTop=messages.scrollHeight;
}

function addAnswer(answer){
 const item=bubble('assistant'),copy=document.createElement('p');copy.textContent=answer.text;item.append(copy);
 if(answer.kind==='recommendation'&&answer.focus==='full'){
  const setup=document.createElement('p');setup.className='buddy-advice';
  setup.textContent=language==='en'
   ?`I’d keep ${answer.alternative} as your second option. For the typography, use ${answer.pairing}. The ${answer.palette} palette will work well here: ${answer.colours.text} for the main text and ${answer.colours.accent} for the focal word.`
   :`Second option ke liye ${answer.alternative} rakh sakte hain. Typography mein ${answer.pairing} use karein. ${answer.palette} palette is video par achi lagegi—main text ${answer.colours.text} aur focal word ${answer.colours.accent} mein rakhein.`;
  item.append(setup);
  const finish=document.createElement('p');finish.className='buddy-advice';
  finish.textContent=language==='en'?`For the final treatment: ${answer.effects}`:`Final treatment ke liye: ${answer.effects}`;
  item.append(finish);
  const note=document.createElement('p');note.className='buddy-follow-up';note.textContent=answer.followUp;item.append(note);
 }
 messages.append(item);messages.scrollTop=messages.scrollHeight;
}

function addTyping(){
 const item=bubble('assistant');item.classList.add('typing');
 const dots=document.createElement('div');dots.className='buddy-typing-dots';dots.setAttribute('aria-label',language==='en'?'AI Buddy is typing':'AI Buddy jawab likh raha hai');
 for(let i=0;i<3;i++)dots.append(document.createElement('i'));
 item.append(dots);messages.append(item);messages.scrollTop=messages.scrollHeight;return item;
}

async function ask(value){
 const query=value.trim();if(!query||replying)return;
 replying=true;input.disabled=true;languageSelect.disabled=true;
 addText('user',query);input.value='';
 const typing=addTyping();
 await new Promise(resolve=>window.setTimeout(resolve,520));
 const answer=answerBuddy(query,context,language);if(answer.category)context={category:answer.category,language};typing.remove();addAnswer(answer);
 input.disabled=false;languageSelect.disabled=false;replying=false;input.focus();
}

function openBuddy(){panel.hidden=false;launcher.setAttribute('aria-expanded','true');spotlight?.setAttribute('aria-expanded','true');window.setTimeout(()=>input.focus(),0);}
function closeBuddy(){panel.hidden=true;launcher.setAttribute('aria-expanded','false');spotlight?.setAttribute('aria-expanded','false');spotlight?.focus();}

function greeting(){return language==='en'?'Hello! I’m AI Buddy. Tell me your video niche, vibe and background, and I’ll recommend the best setup from this editor’s existing caption styles, font pairings, colours and effects.':'Assalamualaikum! Main AI Buddy hoon. Apni video ka niche, vibe aur background batayein—main isi editor ke existing caption styles, font pairings, colours aur effects mein se best setup suggest karunga.';}
function renderQuickPrompts(){quick.replaceChildren();for(const prompt of buddyPromptsByLanguage[language]){const button=document.createElement('button');button.type='button';button.textContent=prompt;button.onclick=()=>ask(prompt);quick.append(button);}}
function setLanguage(next){language=next==='en'?'en':'roman-ur';context={language};localStorage.setItem(languageKey,language);languageSelect.value=language;messages.replaceChildren();renderQuickPrompts();addText('assistant',greeting());input.placeholder=language==='en'?'Describe your video niche, vibe and background…':'Video niche, vibe aur background batayein…';}
setLanguage(language);
languageSelect.addEventListener('change',()=>setLanguage(languageSelect.value));
launcher.addEventListener('click',()=>panel.hidden?openBuddy():closeBuddy());
spotlight?.addEventListener('click',()=>panel.hidden?openBuddy():closeBuddy());
close.addEventListener('click',closeBuddy);
form.addEventListener('submit',event=>{event.preventDefault();ask(input.value);});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!panel.hidden)closeBuddy();});
