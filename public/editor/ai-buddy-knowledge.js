import {stylePresets} from './caption-design.js';

export const buddyPairings=Object.freeze({
 'pair:tactic-cormorant':'Tactic Sans + Cormorant',
 'pair:bebas-montserrat':'Bebas Neue + Montserrat Thin',
 'pair:bebas-montserrat-semibold':'Bebas Neue + Montserrat SemiBold',
 'pair:anton-montserrat':'Anton + Montserrat SemiBold',
 'pair:greatvibes-playfair':'Great Vibes + Playfair Display',
 'pair:akira-poppins':'Akira Expanded + Poppins',
 'pair:advercase-cormorant':'Advercase + Cormorant',
 'pair:coolvetica-poppins':'Coolvetica + Poppins',
 'pair:playfair-montserrat':'Playfair Display + Montserrat',
 'pair:bebas-allura':'Bebas Neue + Allura'
});

export const buddyPromptsByLanguage=Object.freeze({
 'roman-ur':Object.freeze(['Meri video ke liye best caption style?','Podcast / talking-head setup','Gaming captions ka combo','Busy background par readability','Stroke, glow ya shadow?','Urdu / Roman Urdu captions']),
 en:Object.freeze(['Best caption style for my video?','Podcast / talking-head setup','Gaming caption combination','Readability on a busy background','Stroke, glow or shadow?','Urdu / Roman Urdu captions'])
});
export const buddyPrompts=buddyPromptsByLanguage['roman-ur'];

const styleNames=new Set(stylePresets.map(style=>style.name));
const profiles=Object.freeze({
 beauty:{style:'Soft Gloss',alternative:'Editorial Stack',pairing:'pair:advercase-cormorant',palette:'Rose editorial',text:'#fff4ed',accent:'#e7a3b6',reason:'Premium beauty aur fashion footage mein expressive hero ke saath refined, readable support hierarchy milti hai.'},
 girly:{style:'Cloud Kiss',alternative:'Cotton Cloud',pairing:'pair:greatvibes-playfair',palette:'Cotton candy',text:'#fff7fb',accent:'#f3a9c4',reason:'Cute aesthetic ko decorative personality milti hai, jabke short phrases phone size par readable rehte hain.'},
 gaming:{style:'Gaming Headline',alternative:'Wave Punch',pairing:'pair:anton-montserrat',palette:'Ice blue',text:'#ffffff',accent:'#35efff',reason:'Anton focal word ko impact deta hai aur Montserrat support fast gameplay par jaldi decode hota hai.'},
 podcast:{style:'Podcast Pulse',alternative:'Phrase Focus',pairing:'pair:coolvetica-poppins',palette:'Electric lime',text:'#ffffff',accent:'#e0ff58',reason:'Talking-head speech ke liye stable reading position, clear supporting words aur controlled keyword emphasis milta hai.'},
 business:{style:'Clean Talk',alternative:'Highlight Strip',pairing:'pair:coolvetica-poppins',palette:'Ice blue',text:'#ffffff',accent:'#82d9ff',reason:'Corporate, tutorial aur educational content mein neutral sans hierarchy information ko personality se zyada priority deti hai.'},
 realestate:{style:'Property Bold',alternative:'Property Negative',pairing:'pair:playfair-montserrat',palette:'Butter & ink',text:'#ffffff',accent:'#ffd45a',reason:'Premium property hook ke saath practical supporting details clear aur visually distinct rehte hain.'},
 fitness:{style:'Tall Kinetic',alternative:'Condensed Impact',pairing:'pair:bebas-montserrat',palette:'Signal red',text:'#fff6e9',accent:'#ff5146',reason:'Short action hooks ke liye condensed hero strong feel deta hai; support ko spacious rakhna readability preserve karta hai.'},
 comedy:{style:'Meme Impact',alternative:'Pop Trio',pairing:'pair:coolvetica-poppins',palette:'Butter & ink',text:'#ffffff',accent:'#ffe84a',reason:'Reaction aur meme content mein bold punchline treatment clear comic timing aur fast recognition deta hai.'},
 cinematic:{style:'Cinematic Rise',alternative:'Negative Cut',pairing:'pair:playfair-montserrat',palette:'Rose editorial',text:'#fff0ed',accent:'#eea3a6',reason:'Story-led footage mein restrained reveal aur serif/sans contrast cinematic tone ko support karta hai.'},
 urdu:{style:'Urdu Focus',alternative:'Phrase Focus',pairing:'pair:coolvetica-poppins',palette:'Butter & ink',text:'#fffaf2',accent:'#ead3a8',reason:'Urdu Focus proper Nastaliq shaping use karta hai aur Roman Urdu support Poppins mein readable rehta hai.'}
});

const categoryTerms=Object.freeze({
 beauty:['beauty','makeup','skincare','skin care','fashion','perfume','jewelry','jewellery','salon','lipstick','gloss','luxury product'],
 girly:['girly','cute','aesthetic','pastel','feminine','wedding','cloud','soft girl'],
 gaming:['gaming','gamer','gameplay','stream','streamer','twitch','esports','cyber','cyberpunk'],
 podcast:['podcast','talking head','talking-head','interview','coach','personal brand','speaker','conversation'],
 business:['business','corporate','saas','technology','tech','finance','educational','education','tutorial','course','explainer','news'],
 realestate:['real estate','property','apartment','villa','house','home tour','realtor'],
 fitness:['fitness','gym','sports','workout','athlete','motivation','motivational'],
 comedy:['meme','comedy','funny','humor','humour','reaction','ugc'],
 cinematic:['cinematic','film','documentary','trailer','storytelling','travel film','story'],
 urdu:['urdu','roman urdu','hindi','roman hindi','nastaliq']
});

const englishReasons=Object.freeze({
 beauty:'Expressive hero type with refined, readable support creates a premium hierarchy for beauty and fashion footage.',
 girly:'Decorative personality suits a cute aesthetic while short phrases remain readable on a phone screen.',
 gaming:'Anton gives the focal word impact while Montserrat support is quick to decode over fast gameplay.',
 podcast:'A stable reading position, clear supporting words and controlled keyword emphasis work well for talking-head speech.',
 business:'A neutral sans hierarchy keeps corporate, tutorial and educational information clear and credible.',
 realestate:'A premium property hook stays visually distinct from the practical supporting details.',
 fitness:'A condensed hero gives short action hooks energy while spacious support preserves readability.',
 comedy:'Bold punchline treatment supports comic timing and fast recognition in reactions and meme content.',
 cinematic:'Restrained motion and serif/sans contrast support story-led and cinematic footage.',
 urdu:'Urdu Focus uses proper Nastaliq shaping while Roman Urdu support remains readable in Poppins.'
});
const categoryLabels=Object.freeze({beauty:'beauty or fashion',girly:'soft aesthetic',gaming:'gaming',podcast:'podcast or talking-head',business:'business or educational',realestate:'real-estate',fitness:'fitness',comedy:'comedy or reaction',cinematic:'cinematic',urdu:'Urdu or Roman Urdu'});

const normalize=value=>String(value??'').toLocaleLowerCase().replace(/[^\p{L}\p{N}\s/-]/gu,' ').replace(/\s+/g,' ').trim();
const mentions=(text,terms)=>terms.some(term=>text.includes(term));
const classify=text=>Object.entries(categoryTerms).map(([category,terms])=>[category,terms.reduce((score,term)=>score+(text.includes(term)?term.split(' ').length:0),0)]).sort((a,b)=>b[1]-a[1])[0]?.filter(Boolean);
function detectFocus(text){
 if(mentions(text,['font','typeface','pairing','font combo','font combination']))return 'font';
 if(mentions(text,['stroke','glow','shadow','effect','effects','outline']))return 'effects';
 if(mentions(text,['colour','color','palette','contrast']))return 'colour';
 if(mentions(text,['caption style','caption design','template','style']))return 'style';
 return 'full';
}

function chooseProfile(category,text){
 const base={...profiles[category]};
 if(category==='beauty'&&mentions(text,['cute','girly','pastel']))return {...profiles.girly};
 if(category==='beauty'&&mentions(text,['minimal','clean']))return {...base,style:'Cinematic Rise',alternative:'Soft Gloss',pairing:'pair:playfair-montserrat'};
 if(category==='gaming'&&mentions(text,['cyber','glitch','cyberpunk']))return {...base,style:'Cyber Slash',alternative:'Blur Scan',pairing:'pair:akira-poppins'};
 if(category==='gaming'&&mentions(text,['one word','one-word','stream']))return {...base,style:'Wave Punch',alternative:'Gaming Headline'};
 if(category==='podcast'&&mentions(text,['viral','punchy','energetic']))return {...base,style:'Signature Stack',alternative:'Blur Reveal',pairing:'pair:tactic-cormorant'};
 if(category==='business'&&mentions(text,['lesson','education','tutorial','explainer']))return {...base,style:'Phrase Focus',alternative:'Highlight Strip'};
 if(category==='realestate'&&mentions(text,['bright','mixed','changing background']))return {...base,style:'Property Negative',alternative:'Property Bold'};
 if(category==='fitness'&&mentions(text,['two word','two-word','punchy']))return {...base,style:'Akira Stack',alternative:'Tall Kinetic',pairing:'pair:akira-poppins'};
 if(category==='cinematic'&&mentions(text,['editorial','luxury','soft']))return {...base,style:'Editorial Stack',alternative:'Cinematic Rise',pairing:'pair:greatvibes-playfair'};
 return base;
}

function finishAdvice(category,text,language){
 const busy=mentions(text,['busy','clutter','cluttered','changing','mixed background','details']);
 const bright=mentions(text,['bright','light background','white background','daylight']);
 const dark=mentions(text,['dark','black background','night']);
 const neon=category==='gaming'&&mentions(text,['neon','cyber','cyberpunk','stream']);
 if(language==='en'){
  if(neon)return 'Use Glow 22–35 in the accent colour, Stroke 6–10 for separation and Shadow 10–18. Keep heavy glow away from essential supporting text.';
  if(busy)return 'Turn glow off. Use a contrasting dark Stroke at 10–16 plus Shadow at 18–28, and move the caption to a quieter area if needed.';
  if(bright)return 'Turn glow off. Use a dark Stroke at 8–14 or a soft Shadow at 16–24; do not leave pure white text unseparated over bright footage.';
  if(dark)return 'Use white or cream text with one accent. Keep stroke off in most cases; a subtle Shadow at 8–16 is enough. Avoid glow for luxury styles.';
  if(['beauty','girly','cinematic','realestate'].includes(category))return 'Keep glow off and avoid a heavy stroke. Start with clean contrast and add a subtle Shadow at 8–16 only when needed.';
  if(['podcast','business','urdu'].includes(category))return 'Keep glow off and use stable white or cream text. On busy frames, use Stroke 8–12 or Shadow 14–22, but do not make both heavy.';
  return 'Keep glow off by default. If readability is weak, add Shadow 14–22 first, then Stroke 8–12 only if needed.';
 }
 if(neon)return 'Glow 22–35 accent colour mein, Stroke 6–10 separation ke liye aur Shadow 10–18 rakhein. Essential supporting text par heavy glow na lagayein.';
 if(busy)return 'Glow off rakhein. Contrasting dark Stroke 10–16 aur Shadow 18–28 use karein; zarurat ho to caption ko quieter position mein move karein.';
 if(bright)return 'Glow off rakhein. Dark Stroke 8–14 ya soft Shadow 16–24 use karein; bright footage par pure white text ko separation ke baghair na chhorein.';
 if(dark)return 'White ya cream text ke saath aik accent use karein. Stroke aam tor par off aur subtle Shadow 8–16 kaafi hai. Luxury styles mein glow avoid karein.';
 if(['beauty','girly','cinematic','realestate'].includes(category))return 'Glow off aur heavy stroke avoid karein. Pehle clean contrast use karein; zarurat par subtle Shadow 8–16 add karein.';
 if(['podcast','business','urdu'].includes(category))return 'Glow off rakhein. Stable white ya cream text use karein; busy frames par Stroke 8–12 ya Shadow 14–22 lagayein, dono ko heavy na karein.';
 return 'Default mein glow off rakhein. Readability weak ho to pehle Shadow 14–22, phir zarurat par Stroke 8–12 add karein.';
}

function scopedQuestion(language){
 return {kind:'question',text:language==='en'?'I can help only with captions, typography, font pairing, colours and caption readability. Tell me your video niche and vibe—for example podcast, gaming, beauty, business, real estate, education, meme or cinematic.':'Main sirf captions, typography, font pairing, colours aur caption readability mein help karta hoon. Apni video ka niche aur vibe batayein—jaise podcast, gaming, beauty, business, real estate, education, meme ya cinematic.'};
}

export function answerBuddy(input,context={},language=context.language||'roman-ur'){
 const text=normalize(input);
 if(!text)return scopedQuestion(language);
 const scored=classify(text),detected=scored?.[1]>0?scored[0]:null;
 const relevant=detected||mentions(text,['caption','font','typeface','pairing','colour','color','contrast','stroke','glow','shadow','style','highlight','readable','readability','vibe','video']);
 if(!relevant&&!context.category)return scopedQuestion(language);
 const category=detected||context.category;
 if(!category)return {kind:'question',text:language==='en'?'First, tell me the video type and vibe. For example: “dark energetic gaming”, “premium skincare”, “clean podcast” or “educational talking-head”. Also mention whether the background is bright, dark or busy.':'Bilkul—pehle video type aur vibe bata dein. Example: “dark energetic gaming”, “premium skincare”, “clean podcast” ya “educational talking-head”. Background bright, dark ya busy ho to woh bhi mention karein.'};
 const profile=chooseProfile(category,text);
 const style=styleNames.has(profile.style)?profile.style:'Clean Talk';
 const alternative=styleNames.has(profile.alternative)?profile.alternative:'Phrase Focus';
 const pairing=buddyPairings[profile.pairing]??buddyPairings['pair:coolvetica-poppins'];
 const focus=detectFocus(text);
 const common={kind:'recommendation',category,focus,style,alternative,pairing,pairingId:profile.pairing,palette:profile.palette,colours:{text:profile.text,accent:profile.accent},effects:finishAdvice(category,text,language)};
 if(focus==='font')return {...common,text:language==='en'?`For a ${categoryLabels[category]} video, the best font combination from this editor is ${pairing}. The first font gives the focal words a clear personality, while the second keeps supporting captions clean and easy to read.`:`Is ${categoryLabels[category]} video ke liye is editor ka best font combo ${pairing} hai. Pehla font focal words ko clear personality deta hai, jabke doosra supporting captions ko clean aur readable rakhta hai.`};
 if(focus==='style')return {...common,text:language==='en'?`For a ${categoryLabels[category]} video, I’d choose ${style}. ${englishReasons[category]}`:`Is ${categoryLabels[category]} video ke liye main ${style} choose karunga. ${profile.reason}`};
 if(focus==='colour')return {...common,text:language==='en'?`For this ${categoryLabels[category]} video, use the ${profile.palette} palette: ${profile.text} for the main text and ${profile.accent} for the focal word. This gives you clear contrast without making the caption feel over-designed.`:`Is ${categoryLabels[category]} video ke liye ${profile.palette} palette use karein: main text ${profile.text} aur focal word ${profile.accent} mein rakhein. Is se contrast clear rahega aur caption over-designed nahi lagega.`};
 if(focus==='effects')return {...common,text:language==='en'?`For this ${categoryLabels[category]} video: ${common.effects}`:`Is ${categoryLabels[category]} video ke liye: ${common.effects}`};
 return {...common,text:language==='en'?`Got it — for a ${categoryLabels[category]} video, I’d start with ${style}. ${englishReasons[category]}`:`Samajh gaya — is ${categoryLabels[category]} video ke liye meri first choice ${style} hogi. ${profile.reason}`,followUp:language==='en'?'One quick question: is your footage mostly bright, dark or visually busy—and do you want the result to feel clean or punchy? That will help me refine this setup for you.':'Aik quick sawal: aapki footage zyada bright, dark ya visually busy hai—aur aap clean look chahte hain ya punchy? Is se main setup ko aapke liye aur precise kar dunga.'};
}

export function buddyInventory(){return {styles:[...styleNames],pairings:{...buddyPairings}};}
