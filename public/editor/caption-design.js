import {urduHero} from './urdu-focus.js';
import {romanize} from './romanize.js';
import {wordTransition,wordRevealDuration} from './caption-playback.js';
export const palettes={
 electric:{name:'Electric lime',text:'#ffffff',accent:'#e0ff58',dark:'#10120b'},
 scarlet:{name:'Signal red',text:'#fff6e9',accent:'#ff5146',dark:'#271411'},
 violet:{name:'Studio violet',text:'#ffffff',accent:'#b696ff',dark:'#271845'},
 butter:{name:'Butter & ink',text:'#fff3c4',accent:'#ffd45a',dark:'#252219'},
 blush:{name:'Rose editorial',text:'#fff0ed',accent:'#eea3a6',dark:'#502c37'},
 ice:{name:'Ice blue',text:'#f2fbff',accent:'#82d9ff',dark:'#142a38'},
 mono:{name:'Pure monochrome',text:'#ffffff',accent:'#ffffff',dark:'#111111'},
 apricot:{name:'Apricot',text:'#fff4e9',accent:'#ffaf72',dark:'#3b251d'},
 cotton:{name:'Cotton candy',text:'#5a3b55',accent:'#f6c3dc',dark:'#eadcf7'}
};
export const stylePresets=[
 {name:'Solo Beat',kind:'solo',desc:'Montserrat Bold • scale pop',font:94,y:65,text:'#ffffff',hi:'#ffd45a',face:'Montserrat Bold',palette:'butter',ref:'1102 (1)(1).mp4 · 3.44 / 6.88 / 10.32 / 13.76 / 17.21s',note:'Centered single-word Montserrat Bold typography with a scale-in, restrained overshoot and clean settle on every word.'},
 {name:'Cinematic Rise',kind:'rise',desc:'Playfair Display • upright reveal',font:82,y:65,text:'#fff0ed',hi:'#eea3a6',face:'Playfair Rise',palette:'blush',ref:'1102(1).mp4 · 0.55 / 1.09 / 1.64 / 2.19 / 2.73s',note:'Supplied upright Playfair Display Bold with a minimal single-word vertical reveal. Italic is not applied by the template.'},
 {name:'Property Bold',kind:'property',desc:'Bebas Neue hero • Montserrat Thin support',font:86,y:65,text:'#ffffff',hi:'#ffffff',face:'Bebas Contrast',palette:'mono',ref:'anasshaikhonwork_ssspin.io_1793604477(1).mp4 · 3.99 / 7.98 / 11.96 / 15.95 / 19.94s',note:'A restrained Bebas Neue focal keyword with closely aligned Montserrat Thin supporting phrases. No subject masking.'},
 {name:'Highlight Strip',kind:'strip',desc:'Coolvetica • single-word accent',font:57,y:76,text:'#ffffff',hi:'#8750de',face:'Coolvetica Highlight',palette:'violet',ref:'mosaics(1).mp4 · 8.97 / 17.94 / 26.92 / 35.89 / 44.86s',note:'Supplied Coolvetica Regular across the full caption, including the active word inside the purple highlight strip.'},
 {name:'Clean Talk',kind:'clean',desc:'Nimbus Sans • Helvetica-style rhythm',font:52,y:78,text:'#ffffff',hi:'#82d9ff',face:'Helvetica Talk',palette:'ice',ref:'video 10.mp4 · previously inspected 6.82 / 20.47 / 34.12s',note:'Supplied Nimbus Sans Regular—the archive’s closest Helvetica-style face—with quiet talking-head pacing and active-word colour.'},
 {name:'Editorial Stack',kind:'editorial',desc:'Great Vibes hero • upright Playfair support',font:100,y:61,text:'#fff0ed',hi:'#eea3a6',face:'Great Vibes Editorial',palette:'blush',ref:'typography videos(2)(1).mp4 · 0.37–1.86s; typography videos(3)(1).mp4 · 0.45–2.26s',note:'A supplied Great Vibes focal word with supplied upright Playfair Display supporting text. No template italics are applied.'},
 {name:'Soft Flow',kind:'flow',desc:'Advercase Italic • staggered entry',font:66,y:65,text:'#fff3c4',hi:'#ffaf72',face:'Advercase Flow',palette:'apricot',ref:'typography videos(4)(1).mp4 · 0.23 / 0.47 / 0.70 / 0.93 / 1.17s',note:'The original Soft Flow styling, colours, placement and staggered fade/rise are preserved; only the font changes to the supplied Advercase Italic face.'},
 {name:'Negative Cut',kind:'negative',desc:'Coolvetica TTF • lowercase exclusion',font:112,y:65,text:'#ffffff',hi:'#ffffff',face:'Coolvetica Negative',palette:'mono',ref:'User-supplied negative exclusion text reference',note:'Exact reattached coolvetica rg.ttf in default lowercase with reinforced white difference compositing that inverts footage inside each glyph. It is not subject masking.'},
 {name:'Condensed Impact',kind:'condensed',desc:'Tall headlines • punchy emphasis',font:132,y:65,text:'#fff6e9',hi:'#ff5146',face:'StudioCondensed',palette:'scarlet',ref:'condesed.mp4 · 8.05 / 16.11 / 24.16 / 32.21 / 40.26s',note:'Tall condensed type observed. Added kinetic headline builds; art and cutouts not copied.'},
 {name:'Property Negative',kind:'property-negative',desc:'Montserrat negative hero • Montserrat support',font:86,y:65,text:'#ffffff',hi:'#ffffff',face:'Montserrat',palette:'mono',ref:'User-requested property negative treatment',note:'The Montserrat focal keyword uses one clean colour-negative fill with no preset outline or doubled stroke. Montserrat supporting text stays solid and unaffected.'},
 {name:'Minimal Four',kind:'minimal-four',desc:'Clash Display Medium · smooth upward wave',font:60,y:76,text:'#ffffff',hi:'#ffffff',face:'Clash Display Minimal',palette:'mono',ref:'User-supplied Clash Display family',note:'Up to four spoken words in supplied Clash Display Medium. The first word rises, then the remaining words follow in a smooth staggered wave.'},
 {name:'Soft Gloss',kind:'shine',desc:'Advercase rose-glass hero · Cormorant support',font:86,y:56,text:'#fff4ed',hi:'#e7a3b6',face:'Advercase Gloss',palette:'blush',ref:'User-directed coloured glass text treatment',note:'The original Soft Gloss composition is preserved. Only the hero face changes to supplied Advercase Bold and its existing static internal gradient uses a softer rose colour; support layout, edge treatment and motion remain unchanged.'},
 {name:'Outline Text',kind:'outline-text',desc:'Jakarta outline · larger Montserrat SemiBold stack',font:82,y:65,text:'#ffffff',hi:'#e0ff58',face:'Jakarta Outline',palette:'electric',ref:'Contemporary hollow-outline kinetic caption treatment',note:'A centred Plus Jakarta Sans Bold focal word is title-cased and drawn only as an outline with no interior fill. Larger Montserrat SemiBold support is optically centred above and below using measured glyph bounds.'},
 {name:'Pop Trio',kind:'pop-trio',desc:'Proxima Nova Bold · directional punch sequence',font:80,y:64,text:'#ffffff',hi:'#ffffff',face:'Proxima Nova Pop',palette:'mono',ref:'User-supplied Proxima Nova Bold',note:'Three Proxima Nova Bold words hit from alternating directions with a quick squash, subtle rotation and crisp settle instead of repeating the same scale pop.'},
 {name:'Blur Reveal',kind:'blur-reveal',desc:'Bright yellow Bebas hero · balanced Poppins stack',font:88,y:64,text:'#ffffff',hi:'#ffe814',face:'Bebas Contrast',palette:'butter',ref:'User-supplied stacked headline reference',note:'A flat bright-yellow Bebas Neue focal word anchors the composition, with clean Poppins italic support balanced above and below. All background masks and preset drop shadows are intentionally removed.'},
 {name:'Phrase Focus',kind:'phrase-focus',desc:'Montserrat SemiBold Italic · two-line fade',font:64,y:72,text:'#f4f2ed',hi:'#f4f2ed',face:'Montserrat Phrase',palette:'mono',ref:'User-supplied talking-head caption reference',note:'A balanced two-line talking-head caption using the newly supplied exact Montserrat SemiBold face with an italic slant, a soft warm-white reference colour and a simple stationary fade-in.'},
 {name:'Urdu Focus',kind:'urdu-focus',desc:'Nastaliq Urdu • Poppins Roman Urdu',font:78,y:60,text:'#fffaf2',hi:'#ead3a8',face:'Poppins Urdu',palette:'butter',ref:'Original bilingual template',note:'A Noto Nastaliq Urdu focal word paired with clean Poppins Roman Urdu supporting lines.'},
 {name:'Podcast Pulse',kind:'editorial-rail',desc:'Spoken stack • active underline',font:62,y:72,text:'#ffffff',hi:'#e0ff58',face:'Inter',palette:'electric',ref:'Research-led podcast clipping template · OpusClip, TikTok and Descript 2026 guidance',note:'A compact two-line spoken stack with a subtle audio-wave signature, semantic focal word and active-word underline sweep inside the mobile safe area.'},
 {name:'Cloud Kiss',kind:'cloud-kiss',desc:'Playfair Display Italic • dreamy doodles',font:74,y:70,text:'#fff7fb',hi:'#f3a9c4',face:'Playfair Cloud',palette:'cotton',ref:'Research-led cute aesthetic template · Adobe and Canva 2026 trend guidance',note:'A gentle three-word phrase in supplied Playfair Display Italic with a blush focal word, soft float, tiny vector clouds, sparkles and a hand-drawn heart.'},
 {name:'Cotton Cloud',kind:'cotton-cloud',desc:'One word • puffy cloud badge',font:82,y:70,text:'#5a3b55',hi:'#f6c3dc',face:'StudioSerif',palette:'cotton',ref:'Original one-word girly aesthetic template',note:'Each spoken word floats inside its own pastel cloud silhouette with a soft squish, cream outline and tiny sparkle details.'},
 {name:'Gaming Headline',kind:'gaming-kinetic',desc:'Anton keyword • Montserrat SemiBold support',font:88,y:68,text:'#ffffff',hi:'#ffc928',face:'Montserrat Gaming',palette:'butter',ref:'User-supplied gaming caption image',note:'Reference-inspired white and yellow hierarchy: the boxed keyword uses supplied Anton while supporting words use supplied Montserrat SemiBold.'},
 {name:'Wave Punch',kind:'neon-edge',desc:'Luckiest Guy • electric wave glow',font:106,y:70,text:'#ffffff',hi:'#35efff',face:'Luckiest Guy',palette:'ice',ref:'Original gaming kinetic template',note:'One word at a time in Luckiest Guy with a letter-by-letter wave, crisp white face and electric cyan glow.'},
 {name:'Cyber Slash',kind:'glitch-punch',desc:'Montserrat Bold • small-caps signal',font:92,y:70,text:'#ffffff',hi:'#35efff',face:'Montserrat Bold',palette:'ice',ref:'Original cyberpunk gaming template',note:'A clean cyberpunk signal in Montserrat Bold small caps with a slim glass strip, cyan and magenta chromatic edges, tech brackets and a restrained entry glitch.'},
 {name:'Blur Scan',kind:'blur-scan',desc:'Montserrat Thin • lowercase scan',font:106,y:70,text:'#ffffff',hi:'#67efff',face:'Montserrat Thin',palette:'ice',ref:'Research-led 2026 blur and glitch caption trend',note:'A readable lowercase one-word caption in Montserrat Thin with persistent soft RGB ghosting, animated scan lines and restrained horizontal slice displacement.'},
 {name:'Signature Stack',kind:'signature-stack',desc:'Tactic Sans Black • two-tone glide',font:84,y:63,text:'#ffffff',hi:'#ff3030',face:'Tactic Sans',palette:'scarlet',ref:'User-supplied talking-head screenshots',note:'Matched to the supplied two-line look with upright Tactic Sans Black, a white support line, coloured key line, restrained separation shadow and whole-line kinetic entry.'},
 {name:'Tall Kinetic',kind:'tall-kinetic',desc:'Bebas Neue • spaced split-colour rise',font:112,y:65,text:'#ffffff',hi:'#ffd12f',face:'Bebas Tall',palette:'butter',ref:'Original tall talking-head variation',note:'A professional Bebas Neue two-line composition with more breathing room between words, persistent focal colour and masked word-by-word upward reveals.'},
 {name:'Meme Impact',kind:'meme-impact',desc:'Comic Sans Bold • reaction punch',font:78,y:82,text:'#ffffff',hi:'#ffe84a',face:'Comic Meme',palette:'butter',ref:'Original meme template',note:'Uppercase supplied LDF Comic Sans Bold captions with a heavy black outline and a yellow active-word punch.'},
 {name:'Script Contrast',kind:'script-contrast',desc:'Allura support • Bebas Neue hero',font:92,y:65,text:'#fff2ff',hi:'#8f2bd9',face:'Bebas Contrast',palette:'violet',ref:'User-supplied Allura and Bebas Neue composition image',note:'Reference-matched hierarchy with Allura supporting phrases aligned to opposite sides of a centered Bebas Neue contrast block. Decorative horizontal lines are intentionally omitted.'},
 {name:'Akira Stack',kind:'akira-stack',desc:'Two-word split • opposing punch',font:84,y:66,text:'#ffffff',hi:'#ff704f',face:'Akira Stack',palette:'scarlet',ref:'User-supplied Akira Expanded font',note:'Exactly two expanded words form a tight upper/lower stack. The white top word punches in from the left, the warm-coral lower word counters from the right, then both settle cleanly with restrained squash and depth.'},
 {name:'Blue Negative',kind:'blue-negative',desc:'Playfair Italic + Montserrat • reference negative stack',font:78,y:65,text:'#ffffff',hi:'#58b9ff',face:'Playfair Cloud',palette:'ice',ref:'User-supplied “Claude edits are garbage” caption reference',note:'Four-word phrases match the supplied reference: a white italic Playfair focal word sits inside a purple panel, while the Montserrat partner and lower phrase use a blue negative/exclusion treatment.'},
 {name:'Gradient Bay',kind:'gradient-bay',desc:'Bebas Neue gradient • Montserrat SemiBold support',font:90,y:73,text:'#ffffff',hi:'#E43B1E',face:'Bebas Contrast',palette:'apricot',ref:'User-supplied warm-gradient talking-head caption reference',note:'A two-word Bebas Neue hero uses the exact #E43B1E to #EFB74B horizontal gradient. Readable Montserrat SemiBold support sits just below with a slight optical offset, creating a compact, balanced lower-third composition.'}
];
const stop=new Set('a an the is are to of for in on and or but with it this that my your you we i hai hain ho ka ki ke ko se aur mein main kar karo ye woh ek aik apne apni apna rakhein rakhe rakhna karein karna karen bas baat yaad'.split(' '));
const focalTerms=new Set('home homes shade shampoo hair color colour story captions caption website brand serum result results property apartment villa bedroom bedrooms garden terrace investment location spacious luxury offer sale free lichen professional'.split(' '));
export function focalWord(words){let best=0,score=-1;words.forEach((w,i)=>{const clean=w.text.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');const value=(stop.has(clean)?-5:clean.length)+(focalTerms.has(clean)?8:0)+(/\d/.test(clean)?7:0);if(value>score){score=value;best=i;}});return best;}
export function luminance(rgb){return rgb.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);}
export function contrast(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
export function themeForPixels(data,palette='electric'){
 let sum=[0,0,0],n=0,lum=[];for(let i=0;i<data.length;i+=4){if(data[i+3]<128)continue;const p=[data[i],data[i+1],data[i+2]];p.forEach((v,j)=>sum[j]+=v);lum.push(luminance(p));n++;}if(!n)return {text:'#ffffff',accent:palettes[palette].accent,plate:true,variance:0,contrast:1};const mean=sum.map(v=>v/n),dark='#171a18',light='#ffffff';const text=contrast(rgb(light),mean)>=contrast(rgb(dark),mean)?light:dark;const key=Object.keys(palettes).includes(palette)?palette:'electric';let accent=palettes[key].accent;for(let i=0;i<8&&contrast(rgb(accent),mean)<4.5;i++){const target=text==='#171a18'?[23,26,24]:[255,255,255];accent='#'+rgb(accent).map((v,j)=>Math.round(v*.78+target[j]*.22).toString(16).padStart(2,'0')).join('');}const ratio=contrast(rgb(text),mean);const avg=lum.reduce((a,b)=>a+b,0)/n,variance=lum.reduce((s,v)=>s+(v-avg)**2,0)/n;const plate=variance>.035||ratio<5;return {text,accent,plate,variance,contrast:ratio};
}
export function chooseDesign(words,index,goal='mix'){
 if(goal==='premium')return index%3===1?'editorial':'property';if(goal==='property-bold')return 'property';if(goal==='property-negative')return 'property-negative';if(goal==='property')return index%2?'property-negative':'property';if(goal==='cinematic')return index%3===1?'negative':'rise';if(goal==='editorial')return index%2?'flow':'editorial';
 if(words.length<=2)return index%3===0?'negative':'solo';if(words.some(w=>/\d|free|sale|save|offer|price/i.test(w.text)))return 'condensed';return ['property','editorial','strip','condensed'][index%4];
}
export function clusterLayout(words,focal,base,maxWidth,measure,supportSize,supportScale=1){
 // Three connected lines preserve sentence order: lead-in / hero / resolution.
 const fit=(value,size,main)=>{const floor=main?14:Math.max(24,base*.42);while(size>floor&&measure(value,size,main)>maxWidth)size=Math.max(floor,size*.95);return size;};
 const main=words[focal],before=words.slice(0,focal),after=words.slice(focal+1);
 const mainSize=fit(main.text,base*1.45,true),heroWidth=measure(main.text,mainSize,true);
 const nodes=[{main:true,words:[main],x:0,y:0,size:mainSize,maxWidth}];
 for(const [group,side] of [[before,-1],[after,1]]){if(!group.length)continue;const value=group.map(w=>w.text).join(' '),size=fit(value,supportSize??base*.48*supportScale,false),width=measure(value,size,false);const edge=Math.max(heroWidth,width)/2;const x=supportSize!=null?0:side<0?-edge+width/2:edge-width/2;nodes.push({main:false,words:group,x,y:side*(mainSize*.47+size*.58),size,maxWidth});}
 return nodes;
}
export function layoutBalancedClusterY(nodes,measureBox,gap=12){
 if(!nodes.length)return nodes;
 const boxes=new Map(nodes.map(node=>{const measured=measureBox(node)||{};return [node,{ascent:measured.ascent??node.size*(node.main?.72:.58),descent:measured.descent??node.size*(node.main?.4:.2)}];}));
 const heroBox=boxes.get(nodes[0]);
 let leadOffset=0;
 for(const node of nodes.slice(1).filter(node=>node.y<0).reverse()){
  const box=boxes.get(node);
  node.y=-heroBox.ascent-gap-box.descent-leadOffset;
  leadOffset+=box.ascent+box.descent+gap*.55;
 }
 let tailOffset=0;
 for(const node of nodes.slice(1).filter(node=>node.y>0)){
  const box=boxes.get(node);
  node.y=heroBox.descent+gap+box.ascent+tailOffset;
  tailOffset+=box.ascent+box.descent+gap*.55;
 }
 return nodes;
}
export function layoutBalancedClusterXY(nodes,measureBox,gap=12){
 if(!nodes.length)return nodes;
 const boxes=new Map(nodes.map(node=>{const measured=measureBox(node)||{};return [node,{width:measured.width??0,ascent:measured.ascent??node.size*(node.main?.72:.58),descent:measured.descent??node.size*(node.main?.4:.2)}];}));
 const hero=nodes[0],heroBox=boxes.get(hero),supporting=nodes.slice(1),blockWidth=Math.max(heroBox.width,...supporting.map(node=>boxes.get(node).width));
 let leadOffset=0;
 for(const node of supporting.filter(node=>node.y<0).reverse()){
  const box=boxes.get(node);
  node.y=-heroBox.ascent-gap-box.descent-leadOffset;
  node.x=-blockWidth/2+box.width/2;
  leadOffset+=box.ascent+box.descent+gap*.55;
 }
 let tailOffset=0;
 for(const node of supporting.filter(node=>node.y>0)){
  const box=boxes.get(node);
  node.y=heroBox.descent+gap+box.ascent+tailOffset;
  node.x=blockWidth/2-box.width/2;
  tailOffset+=box.ascent+box.descent+gap*.55;
 }
 return nodes;
}
export function layoutUrduCluster(nodes,measureBox,gap=12){return layoutBalancedClusterXY(nodes,measureBox,gap);}
export function propertyLayout(words,focal,base,maxWidth,measure,_supportSize,supportScale=1,balanced=true){
 const width=maxWidth*.86,fit=(text,size,main)=>{const floor=main?14:Math.max(24,base*.42);while(size>floor&&measure(text,size,main)>width)size=Math.max(floor,size*.96);return size;};
 const main=words[focal],size=fit(main.text,base*1.1,true),heroWidth=measure(main.text,size,true),nodes=[{main:true,words:[main],x:0,y:0,size,maxWidth:width}];
 if(!balanced){for(const [group,side]of [[words.slice(0,focal),-1],[words.slice(focal+1),1]]){if(!group.length)continue;const text=group.map(w=>w.text).join(' '),s=fit(text,base*.46*supportScale,false),w=measure(text,s,false),blockWidth=Math.max(heroWidth,w);nodes.push({main:false,words:group,x:side<0?(-blockWidth+w)/2:(blockWidth-w)/2,y:side*(size*.48+s*.57),size:s,maxWidth:width});}return nodes;}
 let upper=words.slice(0,focal),lower=words.slice(focal+1);
 if(!upper.length&&lower.length>2){const split=Math.ceil(lower.length/2);upper=lower.slice(0,split);lower=lower.slice(split);}
 else if(!lower.length&&upper.length>2){const split=Math.ceil(upper.length/2);lower=upper.slice(split);upper=upper.slice(0,split);}
 const rowsFor=group=>{
  if(group.length<4)return [group];
  let best=[group],bestScore=Infinity;
  for(let split=2;split<=group.length-2;split++){
   const rows=[group.slice(0,split),group.slice(split)],widths=rows.map(row=>measure(row.map(w=>w.text).join(' '),base*.46*supportScale,false));
   const score=Math.max(...widths)+Math.abs(widths[0]-widths[1])*.3;
   if(score<bestScore){best=rows;bestScore=score;}
  }
  return best;
 };
 for(const [group,side]of [[upper,-1],[lower,1]]){
  if(!group.length)continue;
  const rows=rowsFor(group),gap=base*.12;
  rows.forEach((row,index)=>{const text=row.map(w=>w.text).join(' '),s=fit(text,base*.46*supportScale,false);const rowOffset=side<0?index-rows.length+1:index;nodes.push({main:false,words:row,x:0,y:side*(size*.48+s*.57)+rowOffset*(s+gap),size:s,maxWidth:width});});
 }
 return nodes;
}
function ease(t){return 1-(1-Math.max(0,Math.min(1,t)))**3;}
export function wordScalePop(elapsed,duration=.22){
 const progress=Math.max(0,Math.min(1,elapsed/Math.max(.001,duration)));
 return progress<.62?.72+.4*ease(progress/.62):1.12-.12*ease((progress-.62)/.38);
}
export function wordWaveRise(progress){
 const p=Math.max(0,Math.min(1,progress));
 const smooth=p*p*(3-2*p);
 return (1-smooth)*.62;
}
export function renderCaption(ctx,c,t,options){
 const {width:W,height:H,kind,face='StudioGrotesk',fontPair,size=88,text='#ffffff',accent='#e0ff58',x=50,y=65,stroke=0,strokeColor='#171a18',glow=0,glowColor='#b9ff39',shadow=0,shadowColor='#171a18',motion=1,plate=false,reveal='phrase',customFace=false,opacity=1,invert=true,formatting={},supportFontSize=60}=options;
 let words=c.words?.length?c.words:c.text.trim().split(/\s+/).map((text,i,a)=>({text,start:c.start+(c.end-c.start)*i/a.length,end:c.start+(c.end-c.start)*(i+1)/a.length}));if(!words.length)return;
 const {letterCase}=formatting;
 let {bold,italic:forceItalic,underline}=formatting;
 if(['upper','small','capital'].includes(letterCase)){
  const lower=value=>value.toLocaleLowerCase();
  const capital=value=>lower(value).replace(/\p{L}/u,letter=>letter.toLocaleUpperCase());
  const changeCase=value=>letterCase==='upper'?value.toLocaleUpperCase():letterCase==='small'?lower(value):capital(value);
  c={...c,text:changeCase(c.text)};
  words=words.map((word,index)=>({...word,text:letterCase==='capital'?(index?lower(word.text):capital(word.text)):changeCase(word.text)}));
 }
 const current=words.findIndex(w=>t>=w.start&&t<w.end),active=current>=0?current:Math.max(0,words.findLastIndex(w=>w.start<=t));const local=t-words[active].start,enter=ease(local/(.16/Math.max(.25,motion))),base=size*W/720;
 const ox=W*x/100,oy=H*y/100,maxW=W*.84,rtl=/[\u0600-\u06ff]/.test(c.text),defaultFocal=Number.isInteger(c.focalIndex)&&c.focalIndex>=0&&c.focalIndex<words.length?c.focalIndex:focalWord(words);
 const mixed=kind==='urdu-focus';
 const meaningful=mixed?words.map((word,index)=>({word,index})).filter(({word})=>{
  const key=romanize(word.text).toLowerCase().replace(/[^a-z]/g,'');
  return !stop.has(key)&&!/^(is|us|iss|uss|yeh|woh|vo|hum|ham|tum|aap|tu|mujhe|mujh|tujhe|tujh|use|usse|ise|isse|unhe|unhein|inhe|inhein|unko|inko|mera|meri|mere|hamara|hamari|humara|tumhara|tumhari|aapka|aapki|apka|apki|apna|apni|apne|un|in|tab|jab|ya|bahut|bohat|karo|karein)$/.test(key);
 }):[];
 const known=meaningful.filter(({word})=>urduHero(word));
 const candidates=known.length?known:meaningful;
 const override=mixed?words.findIndex(word=>word.urduFocusOverride):-1;
 const focal=override>=0?override:mixed&&candidates.length&&!candidates.some(({index})=>index===defaultFocal)
  ?candidates[focalWord(candidates.map(({word})=>word))].index
  :defaultFocal;
 const mixedHero=mixed&&(override>=0||meaningful.some(({index})=>index===focal))?urduHero(words[focal]):undefined;
 ctx.save();ctx.globalAlpha*=opacity;ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction=rtl?'rtl':'ltr';ctx.lineJoin='round';
 function font(s,weight=700,italic=false,family=face,smallCaps=false){
  const stack=family==='Tactic Sans'?'"Tactic Sans", "Montserrat", Arial, sans-serif':`"${family}", Arial, sans-serif`;
  ctx.font=`${italic||forceItalic?'italic ':''}${smallCaps&&(letterCase==null||letterCase==='template')?'small-caps ':''}${bold?900:weight} ${s}px ${stack}`;
 }
 let part;
 function fill(value,px,py,s){
  if(glow>0){ctx.save();ctx.shadowColor=glowColor;ctx.shadowBlur=glow*W/720;ctx.shadowOffsetX=0;ctx.shadowOffsetY=0;ctx.globalAlpha*=.72;ctx.fillText(value,px,py);ctx.restore();}
  if(shadow>0){ctx.shadowColor=shadowColor;ctx.shadowBlur=shadow*W/720;ctx.shadowOffsetX=0;ctx.shadowOffsetY=Math.max(1,shadow*.22*W/720);}
  if(stroke>0){ctx.strokeStyle=strokeColor;ctx.lineWidth=stroke*W/720;ctx.strokeText(value,px,py);}
  ctx.fillText(value,px,py);
  if(options.onBounds&&ctx.globalAlpha>.08&&value.trim()){
   const metrics=ctx.measureText(value),matrix=ctx.getTransform();
   options.onBounds(
    matrix.a*(px-metrics.width/2)+matrix.e,
    matrix.d*(py-s*.6)+matrix.f,
    matrix.a*(px+metrics.width/2)+matrix.e,
    matrix.d*(py+s*.6)+matrix.f,part
   );
  }
  if(underline){
   const metrics=ctx.measureText(value);
   const lineY=py+Math.max(s*.37,(metrics.actualBoundingBoxDescent||0)+s*.065);
   ctx.fillRect(px-metrics.width/2,lineY,metrics.width,Math.max(1,s*.055));
  }
 }
 function safeSize(value,s,width=maxW){font(s);while(ctx.measureText(value).width>width&&s>12){s*=.93;font(s);}return s;}
 function write(value,px,py,s,color=text,opts={}){if(!value)return;font(s,opts.weight||700,opts.italic,opts.family||face);ctx.save();if(opts.alpha!=null)ctx.globalAlpha*=opts.alpha;const exclusion=opts.negative==='exclusion';if(exclusion){ctx.globalCompositeOperation='difference';ctx.fillStyle='#ffffff';ctx.strokeStyle='#ffffff';ctx.lineWidth=Math.max(1,s*.025);ctx.strokeText(value,px,py);}else if(opts.negative){ctx.globalCompositeOperation='difference';ctx.fillStyle=color;}else{ctx.fillStyle=color;ctx.shadowColor='#171a18';ctx.shadowBlur=(plate||kind==='clean')?s*.09:0;ctx.shadowOffsetY=kind==='clean'?2:0;}fill(value,px,py,s);ctx.restore();}
 function lines(list,s,width=maxW,weight=700,italic=false){font(s,weight,italic);let rows=[],line=[],used=0;for(let i=0;i<list.length;i++){const w=list[i],wi=words.indexOf(w),wordWidth=ctx.measureText(w.text).width,space=ctx.measureText(' ').width;if(line.length&&used+wordWidth+space>width){rows.push(line);line=[];used=0;}line.push({w,index:wi,width:wordWidth,space});used+=wordWidth+(line.length>1?space:0);}if(line.length)rows.push(line);return rows;}
 function pill(px,py,width,height,color){ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(px-width/2,py-height/2,width,height,Math.min(10*W/720,height*.15));ctx.fill();}
 if(plate&&!['negative','orbit','editorial','property','property-negative','shine'].includes(kind)){pill(ox,oy,maxW+base*.25,Math.min(H*.42,base*(['property','property-negative','editorial','orbit'].includes(kind)?3.4:2.5)),text==='#171a18'?'#ffffffd9':'#171a18d9');}
 if(kind==='editorial-rail'){
  const phrase=words.slice(0,4),focusIndex=focal<phrase.length?focal:focalWord(phrase),split=phrase.length>2?2:phrase.length,rows=[phrase.slice(0,split),phrase.slice(split)].filter(row=>row.length),maxWidth=W*.68,gapFactor=.16;
  let size=base*.92;
  const metricsFor=(word,currentSize)=>{const index=phrase.indexOf(word),wordSize=currentSize*(index===focusIndex?1.1:1);font(wordSize,index===focusIndex?800:650);return {index,wordSize,width:ctx.measureText(word.text).width};};
  const rowWidth=(row,currentSize)=>row.reduce((sum,word)=>sum+metricsFor(word,currentSize).width,0)+Math.max(0,row.length-1)*currentSize*gapFactor;
  while(rows.some(row=>rowWidth(row,size)>maxWidth)&&size>14)size*=.93;
  const widest=Math.max(...rows.map(row=>rowWidth(row,size))),blockLeft=ox-widest/2,waveX=blockLeft-size*.36,lineStep=size*1.14;
  const waveTime=Math.max(0,t-c.start)*7*Math.max(.25,motion);
  ctx.save();ctx.fillStyle=accent;ctx.globalAlpha*=.82;
  [.36,.62,.44].forEach((height,index)=>{const pulse=1+.18*Math.sin(waveTime+index*1.35),barHeight=size*height*pulse;ctx.fillRect(waveX+index*size*.075,oy-barHeight/2,Math.max(2,W*.006),barHeight);});
  ctx.restore();
  rows.forEach((row,rowIndex)=>{
   let cursor=rowIndex===0?ox-rowWidth(row,size)/2:blockLeft;
   row.forEach(word=>{
    const {index,wordSize,width}=metricsFor(word,size),sourceIndex=words.indexOf(word),elapsed=t-word.start,progress=ease(elapsed/wordRevealDuration(words,sourceIndex,.18/Math.max(.25,motion),c.end)),px=cursor+width/2,py=oy+(rowIndex-(rows.length-1)/2)*lineStep;cursor+=width+size*gapFactor;
    if(elapsed<0)return;
    ctx.save();ctx.translate(px,py+(1-progress)*wordSize*.18);ctx.globalAlpha*=.18+.82*progress;ctx.fillStyle=index===active||index===focusIndex?accent:text;ctx.shadowColor='#050706';ctx.shadowBlur=wordSize*.08;fill(word.text,0,0,wordSize);
    if(index===active){const sweep=ease(elapsed/(.24/Math.max(.25,motion)));ctx.shadowBlur=0;ctx.fillStyle=accent;ctx.fillRect(-width/2,wordSize*.43,width*sweep,Math.max(2,wordSize*.055));}
    ctx.restore();
   });
  });
 }else if(kind==='blue-negative'){
  const phrase=words.slice(0,4),explicitHero=Number.isInteger(c.focalIndex)?Math.min(c.focalIndex,phrase.length-1):0,heroWord=phrase[explicitHero],others=phrase.filter((_,index)=>index!==explicitHero),partnerWord=others[0],lowerWords=others.slice(1),templateCase=letterCase==null||letterCase==='template';
  const labelFor=word=>templateCase?word?.text.toLocaleLowerCase()??'':word?.text??'',heroLabel=labelFor(heroWord),partnerLabel=labelFor(partnerWord),lowerLabel=lowerWords.map(labelFor).join(' ');
  const heroFace=customFace?face:'Playfair Cloud',supportFace=fontPair?.support??(customFace?face:'Montserrat'),heroWeight=fontPair?.mainWeight??650,supportWeight=fontPair?.supportWeight??500,supportItalic=!!fontPair?.supportItalic;
  let heroSize=base*1.12,partnerSize=base*.88*(supportFontSize/52),lowerSize=base*.76*(supportFontSize/52),gap=base*.08;
  const measure=()=>{font(heroSize,heroWeight,true,heroFace);const hero=ctx.measureText(heroLabel);font(partnerSize,supportWeight,supportItalic,supportFace);const partner=ctx.measureText(partnerLabel);font(lowerSize,supportWeight,supportItalic,supportFace);const lower=ctx.measureText(lowerLabel);return {hero,partner,lower,topWidth:hero.width+gap+partner.width};};
  let measured=measure();const supportFloor=Math.max(18,base*.45);while(Math.max(measured.topWidth,measured.lower.width)>maxW*.84&&lowerSize>supportFloor){heroSize*=.94;partnerSize*=.94;lowerSize=Math.max(supportFloor,lowerSize*.94);gap*=.94;measured=measure();}
  const heroAscent=measured.hero.actualBoundingBoxAscent??heroSize*.7,heroDescent=measured.hero.actualBoundingBoxDescent??heroSize*.2,panelPadX=heroSize*.12,panelPadY=heroSize*.1,panelWidth=measured.hero.width+panelPadX*2,panelHeight=heroAscent+heroDescent+panelPadY*2,topWidth=panelWidth+(partnerLabel?gap+measured.partner.width:0),topLeft=ox-topWidth/2,heroX=topLeft+panelWidth/2,partnerX=topLeft+panelWidth+gap+measured.partner.width/2,topY=oy-base*.2,lowerY=topY+heroDescent+Math.max(base*.22,H*.01)+(measured.lower.actualBoundingBoxAscent??lowerSize*.62),arrival=ease((t-c.start)/(.32/Math.max(.25,motion)));
  const negativeBlue=(label,x,y,size)=>{ctx.save();ctx.globalCompositeOperation='difference';ctx.fillStyle='#ffffff';fill(label,x,y,size);ctx.restore();ctx.save();ctx.globalCompositeOperation='source-over';ctx.globalAlpha*=.72;ctx.fillStyle=accent;ctx.fillText(label,x,y);ctx.restore();};
  part='main';ctx.save();ctx.globalAlpha*=.08+.92*arrival;ctx.translate(-(1-arrival)*base*.08,0);ctx.fillStyle='rgba(69,45,154,.9)';ctx.fillRect(heroX-panelWidth/2,topY-heroAscent-panelPadY,panelWidth,panelHeight);ctx.fillStyle='#ffffff';font(heroSize,heroWeight,true,heroFace);fill(heroLabel,heroX,topY,heroSize);ctx.restore();
  if(partnerLabel){part='lead';ctx.save();ctx.globalAlpha*=.08+.92*arrival;ctx.translate((1-arrival)*base*.08,0);font(partnerSize,supportWeight,supportItalic,supportFace);negativeBlue(partnerLabel,partnerX,topY,partnerSize);ctx.restore();}
  if(lowerLabel){part='tail';ctx.save();ctx.globalAlpha*=.08+.92*arrival;ctx.translate(0,(1-arrival)*base*.1);font(lowerSize,supportWeight,supportItalic,supportFace);negativeBlue(lowerLabel,ox,lowerY,lowerSize);ctx.restore();}
 }else if(kind==='gradient-bay'){
  const phrase=words.slice(0,5),templateCase=letterCase==null||letterCase==='template',heroCount=phrase.length>=4?2:1,heroStart=heroCount===1?Math.min(focal,phrase.length-1):Math.max(0,Math.min(phrase.length-heroCount,focal>0?focal-1:0)),heroWords=phrase.slice(heroStart,heroStart+heroCount),supportWords=phrase.filter((_,index)=>index<heroStart||index>=heroStart+heroCount),heroLabel=heroWords.map(word=>templateCase?word.text.toLocaleUpperCase():word.text).join(' '),supportLabel=supportWords.map(word=>templateCase?word.text.toLocaleLowerCase():word.text).join(' ');
  const heroFace=fontPair?.main??(customFace?face:'Bebas Contrast'),supportFace=fontPair?.support??(customFace?face:'Montserrat Gaming'),heroWeight=fontPair?.mainWeight??400,supportWeight=fontPair?.supportWeight??600,supportItalic=!!fontPair?.supportItalic;
  let heroSize=base*1.08,supportSize=base*.56*(supportFontSize/52);font(heroSize,heroWeight,false,heroFace);while(ctx.measureText(heroLabel).width>maxW*.78&&heroSize>18){heroSize*=.94;font(heroSize,heroWeight,false,heroFace);}const heroMetrics=ctx.measureText(heroLabel),heroWidth=heroMetrics.width,heroAscent=heroMetrics.actualBoundingBoxAscent??heroSize*.72,heroDescent=heroMetrics.actualBoundingBoxDescent??heroSize*.18;
  const supportFloor=Math.max(18,base*.45);font(supportSize,supportWeight,supportItalic,supportFace);while(supportLabel&&ctx.measureText(supportLabel).width>maxW*.72&&supportSize>supportFloor){supportSize=Math.max(supportFloor,supportSize*.94);font(supportSize,supportWeight,supportItalic,supportFace);}const supportMetrics=supportLabel?ctx.measureText(supportLabel):null,supportAscent=supportMetrics?.actualBoundingBoxAscent??supportSize*.62,gap=Math.max(base*.08,H*.005),heroY=supportLabel?oy-(heroDescent+gap+supportAscent)*.35:oy,supportY=heroY+heroDescent+gap+supportAscent,supportX=ox+Math.min(heroWidth*.065,base*.12),arrival=ease((t-c.start)/(.3/Math.max(.25,motion))),supportArrival=ease((t-c.start-.06)/(.32/Math.max(.25,motion)));
  part='main';({bold,italic:forceItalic,underline}={...formatting,...options.partFormatting?.main});const mainOffset=options.partPositions?.main;ctx.save();if(mainOffset)ctx.translate(mainOffset.x*W/100,mainOffset.y*H/100);ctx.translate(0,(1-arrival)*base*.13);ctx.globalAlpha*=.1+.9*arrival;font(heroSize,heroWeight,false,heroFace);const heroGradient=ctx.createLinearGradient(ox-heroWidth/2,heroY,ox+heroWidth/2,heroY);heroGradient.addColorStop(0,'#E43B1E');heroGradient.addColorStop(1,'#EFB74B');ctx.fillStyle=heroGradient;fill(heroLabel,ox,heroY,heroSize);ctx.restore();
  if(supportLabel){part='tail';({bold,italic:forceItalic,underline}={...formatting,...options.partFormatting?.tail});const supportOffset=options.partPositions?.tail;ctx.save();if(supportOffset)ctx.translate(supportOffset.x*W/100,supportOffset.y*H/100);ctx.translate(0,(1-supportArrival)*supportSize*.22);ctx.globalAlpha*=.08+.92*supportArrival;ctx.fillStyle=text;font(supportSize,supportWeight,supportItalic,supportFace);fill(supportLabel,supportX,supportY,supportSize);ctx.restore();}
 }else if(kind==='phrase-focus'){
  const phrase=words.slice(0,4),templateCase=letterCase==null||letterCase==='template',labels=phrase.map(word=>templateCase?word.text.toLocaleLowerCase():word.text),phraseFace=customFace?face:'Montserrat Phrase';
  let size=base,split=labels.length>1?1:labels.length;
  const rowValue=(start,end)=>labels.slice(start,end).join(' '),measureRows=currentSize=>{font(currentSize,600,true,phraseFace);return [ctx.measureText(rowValue(0,split)).width,ctx.measureText(rowValue(split,labels.length)).width];};
  if(labels.length>1){let best=Infinity;for(let index=1;index<labels.length;index++){font(size,600,true,phraseFace);const first=ctx.measureText(rowValue(0,index)).width,second=ctx.measureText(rowValue(index,labels.length)).width,score=Math.abs(first-second)+Math.max(first,second)*.05;if(score<best){best=score;split=index;}}}
  let widths=measureRows(size);while(Math.max(...widths)>maxW*.78&&size>16){size*=.94;widths=measureRows(size);}
  const rows=labels.length>1?[rowValue(0,split),rowValue(split,labels.length)]:[rowValue(0,labels.length)],lineHeight=size*1.08,fade=ease((t-c.start)*Math.max(.25,motion)/.32),startY=oy-(rows.length-1)*lineHeight/2;
  rows.forEach((value,index)=>write(value,ox,startY+index*lineHeight,size,text,{weight:600,italic:true,family:phraseFace,alpha:fade}));
 }else if(kind==='outline-text'){
  const heroIndex=focal<words.length?focal:focalWord(words),hero=words[heroIndex],templateCase=letterCase==null||letterCase==='template',heroLabel=templateCase?hero.text.toLocaleLowerCase().replace(/\p{L}/u,letter=>letter.toLocaleUpperCase()):hero.text,showPhrase=reveal==='phrase';
  let upperSource=words.slice(0,heroIndex),lowerSource=words.slice(heroIndex+1);if(!lowerSource.length&&upperSource.length>1){const split=Math.ceil(upperSource.length/2);lowerSource=upperSource.slice(split);upperSource=upperSource.slice(0,split);}else if(!upperSource.length&&lowerSource.length>1){const split=Math.ceil(lowerSource.length/2);upperSource=lowerSource.slice(0,split);lowerSource=lowerSource.slice(split);}const visible=list=>showPhrase?list:list.filter(word=>word.start<=t),upperWords=visible(upperSource),lowerWords=visible(lowerSource),heroVisible=showPhrase||hero.start<=t;
  const heroFace=customFace?face:'Jakarta Outline',supportFace=fontPair?.support??(customFace?face:'Montserrat Outline'),heroWeight=fontPair?.mainWeight??700,supportWeight=fontPair?.supportWeight??600,supportItalic=!!fontPair?.supportItalic,opticalX=metrics=>ox+((metrics.actualBoundingBoxLeft??metrics.width/2)-(metrics.actualBoundingBoxRight??metrics.width/2))/2;
  let heroSize=base*1.22;font(heroSize,heroWeight,false,heroFace);while(ctx.measureText(heroLabel).width>maxW*.72&&heroSize>16){heroSize*=.94;font(heroSize,heroWeight,false,heroFace);}const heroMetrics=ctx.measureText(heroLabel),heroWidth=heroMetrics.width,heroAscent=heroMetrics.actualBoundingBoxAscent??heroSize*.62,heroDescent=heroMetrics.actualBoundingBoxDescent??heroSize*.16,heroX=opticalX(heroMetrics),gap=Math.max(base*.12,H*.005);
  const valueFor=list=>list.map(word=>word.text).join(' '),upperValue=valueFor(upperWords),lowerValue=valueFor(lowerWords);let supportSize=base*.56*(supportFontSize/52),supportFloor=Math.max(18,base*.42);font(supportSize,supportWeight,supportItalic,supportFace);const supportWidth=value=>value?ctx.measureText(value).width:0;while(Math.max(supportWidth(upperValue),supportWidth(lowerValue))>maxW*.72&&supportSize>supportFloor){supportSize=Math.max(supportFloor,supportSize*.94);font(supportSize,supportWeight,supportItalic,supportFace);}
  const heroArrival=ease((t-c.start)/(.3/Math.max(.25,motion)));
  if(heroVisible){part='main';({bold,italic:forceItalic,underline}={...formatting,...options.partFormatting?.main});const offset=options.partPositions?.main;ctx.save();if(offset)ctx.translate(offset.x*W/100,offset.y*H/100);ctx.translate(heroX,oy);ctx.scale(.94+.06*heroArrival,.94+.06*heroArrival);ctx.globalAlpha*=.12+.88*heroArrival;font(heroSize,heroWeight,false,heroFace);ctx.strokeStyle=accent;ctx.lineWidth=Math.max(2,heroSize*.038);ctx.lineJoin='round';ctx.shadowColor=accent;ctx.shadowBlur=heroSize*.075;ctx.strokeText(heroLabel,0,0);if(underline){ctx.shadowBlur=0;ctx.fillStyle=accent;ctx.fillRect(-heroWidth/2,heroSize*.43,heroWidth,Math.max(2,heroSize*.045));}if(options.onBounds){const matrix=ctx.getTransform();options.onBounds(matrix.a*(-heroWidth/2)+matrix.e,matrix.d*(-heroSize*.62)+matrix.f,matrix.a*(heroWidth/2)+matrix.e,matrix.d*(heroSize*.62)+matrix.f,part);}ctx.restore();}
  const supportBlock=(value,side,delay,partName)=>{if(!value)return;part=partName;({bold,italic:forceItalic,underline}={...formatting,...options.partFormatting?.[partName]});const arrival=ease((t-c.start-delay)/(.3/Math.max(.25,motion))),offset=options.partPositions?.[partName];font(supportSize,supportWeight,supportItalic,supportFace);const metrics=ctx.measureText(value),ascent=metrics.actualBoundingBoxAscent??supportSize*.58,descent=metrics.actualBoundingBoxDescent??supportSize*.18,x=opticalX(metrics),y=side<0?oy-heroAscent-gap-descent:oy+heroDescent+gap+ascent;ctx.save();if(offset)ctx.translate(offset.x*W/100,offset.y*H/100);ctx.translate(0,-side*(1-arrival)*supportSize*.2);ctx.fillStyle=text;ctx.globalAlpha*=.12+.88*arrival;fill(value,x,y,supportSize);ctx.restore();};
  supportBlock(upperValue,-1,.05,'lead');supportBlock(lowerValue,1,.11,'tail');
 }else if(kind==='blur-reveal'){
  const stack=words.slice(0,3),heroIndex=focal<stack.length?focal:focalWord(stack),hero=stack[heroIndex],templateCase=letterCase==null||letterCase==='template',heroLabel=templateCase?hero.text.toLocaleUpperCase():hero.text,heroFace=customFace?face:'Bebas Contrast',supportFace=fontPair?.support??(customFace?face:'Poppins'),heroWeight=fontPair?.mainWeight??400,supportWeight=fontPair?.supportWeight??600,supportItalic=fontPair?!!fontPair.supportItalic:true;
  let leadWords=stack.slice(0,heroIndex),tailWords=stack.slice(heroIndex+1);if(!tailWords.length&&leadWords.length>1){tailWords=leadWords.slice(-1);leadWords=leadWords.slice(0,-1);}else if(!leadWords.length&&tailWords.length>1){leadWords=tailWords.slice(0,1);tailWords=tailWords.slice(1);}const labelFor=list=>list.map(word=>templateCase?word.text.toLocaleLowerCase():word.text).join(' '),leadLabel=labelFor(leadWords),tailLabel=labelFor(tailWords);
  let heroSize=base*1.08,supportSize=base*.56*(supportFontSize/52),supportFloor=Math.max(18,base*.42);font(heroSize,heroWeight,false,heroFace);while(ctx.measureText(heroLabel).width>maxW*.76&&heroSize>18){heroSize*=.94;font(heroSize,heroWeight,false,heroFace);}const heroMetrics=ctx.measureText(heroLabel),heroWidth=heroMetrics.width,heroAscent=heroMetrics.actualBoundingBoxAscent??heroSize*.72;
  const supportMetrics=value=>{font(supportSize,supportWeight,supportItalic,supportFace);const metrics=value?ctx.measureText(value):null;return {width:metrics?.width??0,ascent:metrics?.actualBoundingBoxAscent??supportSize*.62,descent:metrics?.actualBoundingBoxDescent??supportSize*.2};};let leadMetrics=supportMetrics(leadLabel),tailMetrics=supportMetrics(tailLabel);while(Math.max(leadMetrics.width,tailMetrics.width)>maxW*.72&&supportSize>supportFloor){supportSize=Math.max(supportFloor,supportSize*.94);leadMetrics=supportMetrics(leadLabel);tailMetrics=supportMetrics(tailLabel);}
   const heroY=oy,heroDescent=heroMetrics.actualBoundingBoxDescent??heroSize*.18,visibleGap=Math.max(base*.11,H*.005),clarity=ease((t-c.start)/(.38/Math.max(.25,motion))),supportSpread=Math.min(heroWidth*.22,base*.32,maxW*.1);
   const support=(value,metrics,side,partName)=>{if(!value)return;part=partName;({bold,italic:forceItalic,underline}={...formatting,...options.partFormatting?.[partName]});const y=side<0?heroY-heroAscent-visibleGap-metrics.descent:heroY+heroDescent+visibleGap+metrics.ascent,balancedX=side*supportSpread,arrivalX=side*(1-clarity)*base*.12,offset=options.partPositions?.[partName];ctx.save();if(offset)ctx.translate(offset.x*W/100,offset.y*H/100);ctx.globalAlpha*=.08+.92*clarity;ctx.filter=`blur(${(1-clarity)*supportSize*.12}px)`;ctx.fillStyle=text;font(supportSize,supportWeight,supportItalic,supportFace);fill(value,ox+balancedX+arrivalX,y,supportSize);ctx.restore();};
  support(leadLabel,leadMetrics,-1,'lead');support(tailLabel,tailMetrics,1,'tail');
  part='main';({bold,italic:forceItalic,underline}={...formatting,...options.partFormatting?.main});const mainOffset=options.partPositions?.main;ctx.save();if(mainOffset)ctx.translate(mainOffset.x*W/100,mainOffset.y*H/100);ctx.globalAlpha*=.08+.92*clarity;ctx.filter=`blur(${(1-clarity)*heroSize*.105}px)`;ctx.fillStyle=accent;font(heroSize,heroWeight,false,heroFace);fill(heroLabel,ox,heroY+(1-clarity)*base*.14,heroSize);ctx.restore();
 }else if(kind==='pop-trio'){
  const trio=words.slice(0,3);
  const labels=trio.map(word=>letterCase==='template'?word.text.toLowerCase():word.text);
  font(base,700,false,face,letterCase!=='upper');
  const size=Math.min(base,base*maxW/Math.max(1,ctx.measureText(labels.join(' ')).width*1.12));
  font(size,700,false,face,letterCase!=='upper');
  const order=rtl?[...trio.keys()].reverse():[...trio.keys()];
  let cursor=ox-ctx.measureText(labels.join(' ')).width/2;
  const gap=ctx.measureText(' ').width;
  for(const index of order){
   const label=labels[index];
   const width=ctx.measureText(label).width;
   const elapsed=t-trio[index].start;
   if(elapsed>=0){
    const progress=Math.min(1,elapsed/wordRevealDuration(trio,index,.26/Math.max(.25,motion),c.end));
    const clarity=ease(progress);
    ctx.save();
    const direction=[-1,0,1][index%3],lift=[0,.34,-.12][index%3],turn=[-.075,.035,.065][index%3],impact=Math.sin(Math.PI*Math.min(1,progress/.82))*(1-progress),offsetX=direction*size*(.52*(1-clarity)-.09*impact),offsetY=lift*size*(1-clarity)-size*.08*impact;
    ctx.translate(cursor+width/2+offsetX,oy+offsetY);
    ctx.rotate(turn*(1-clarity));
    const scaleX=1+(index%3===1?.2:-.16)*(1-clarity)+.09*impact,scaleY=1+(index%3===1?-.26:.13)*(1-clarity)+.08*impact;
    ctx.scale(scaleX,scaleY);
    ctx.globalAlpha*=.08+.92*clarity;
    ctx.filter=`blur(${(1-clarity)*size*.035}px)`;
    ctx.fillStyle=text;
    fill(label,0,0,size);
    ctx.restore();
   }
   cursor+=width+gap;
  }
 }else if(kind==='minimal-four'){
  const phrase=words.slice(0,4);
  let s=base;
  font(s,500,false,face);
  let gap=ctx.measureText(' ').width;
  const phraseWidth=()=>phrase.reduce((sum,word)=>sum+ctx.measureText(word.text).width,0)+gap*Math.max(0,phrase.length-1);
  while(phraseWidth()>maxW&&s>12){s*=.93;font(s,500,false,face);gap=ctx.measureText(' ').width;}
  const widths=phrase.map(word=>ctx.measureText(word.text).width);
  let cursor=ox-(widths.reduce((sum,width)=>sum+width,0)+gap*Math.max(0,phrase.length-1))/2;
  const sequenceWindow=Math.min(.72,Math.max(.36,(c.end-c.start)*.42))/Math.max(.25,motion);
  const stagger=sequenceWindow*.16,duration=sequenceWindow*.52;
  phrase.forEach((word,index)=>{
   const width=widths[index],px=cursor+width/2;
   cursor+=width+gap;
   const elapsed=t-(c.start+index*stagger);
   if(elapsed<0)return;
   const progress=Math.max(0,Math.min(1,elapsed/duration));
   ctx.save();
   ctx.translate(px,oy+wordWaveRise(progress)*s);
   ctx.globalAlpha*=.08+.92*(progress*progress*(3-2*progress));
   ctx.fillStyle=text;
   font(s,500,false,face);
   fill(word.text,0,0,s);
   ctx.restore();
  });
 }else if(kind==='solo'||kind==='rise'||kind==='negative'){
  const transition=wordTransition(words,t,motion);if(transition.index<0){ctx.restore();return;}
  ctx.translate(ox,oy);
  const paintWord=(index,alpha,outgoing=false)=>{const w=words[index],label=kind==='negative'&&(letterCase==null||letterCase==='template')?w.text.toLowerCase():w.text;let s=base*(kind==='negative'?1.25:1);if(kind==='negative'){font(s,400,false,face);while(ctx.measureText(label).width>maxW&&s>12){s*=.93;font(s,400,false,face);}}else s=safeSize(label,s);
   ctx.save();if(kind==='solo'){const scale=outgoing?1:wordScalePop(Math.max(0,t-w.start),.22/Math.max(.25,motion));ctx.scale(scale,scale);}
   if(kind==='rise'){ctx.beginPath();ctx.rect(-maxW/2,-s*.75,maxW,s*1.5);ctx.clip();}
   const rise=ease((t-w.start)/wordRevealDuration(words,index,.16/Math.max(.25,motion),c.end));
   const dy=kind==='rise'&&!outgoing?(1-rise)*s*.7:0;
   write(label,0,dy,s,index%3===1?accent:text,{alpha,negative:kind==='negative'?'exclusion':false,family:face,weight:kind==='negative'?400:700});ctx.restore();
  };
  if(transition.previous>=0&&transition.progress<1)paintWord(transition.previous,1-transition.progress,true);
  paintWord(transition.index,transition.progress);
 }else if(['property','property-negative','editorial','orbit','shine','urdu-focus'].includes(kind)){
  const main=words[focal],clusterStart=ease((t-c.start)*6*motion);const mainFace=mixed?'Noto Nastaliq Urdu':customFace?face:kind==='orbit'?'StudioCondensed':kind==='property'?'Bebas Contrast':kind==='property-negative'?'Montserrat':kind==='shine'?'Advercase Gloss':face;
  const supportFace=mixed?'Poppins Urdu':fontPair?.support??(customFace?face:kind==='property'?'Montserrat Thin':kind==='property-negative'?'Montserrat':kind==='editorial'?'Playfair Editorial':kind==='shine'?'Cormorant Gloss':'StudioText');
  const mainWeight=mixed?700:fontPair?.mainWeight??(kind==='shine'&&!customFace?700:kind==='property-negative'&&!customFace?700:(kind==='property'||kind==='editorial')&&!customFace?400:700),supportWeight=mixed?400:fontPair?.supportWeight??(kind==='property'&&!customFace?100:kind==='shine'&&!customFace?500:400),supportItalic=!mixed&&!!fontPair?.supportItalic;
  const displayWords=words.map((w,i)=>mixed?{...w,text:i===focal?(mixedHero??romanize(w.text)):romanize(w.text)}:(letterCase==null||letterCase==='template')&&i===focal&&(kind==='orbit'||kind==='shine')?{...w,text:w.text.toUpperCase()}:w);
  const supportScale=supportFontSize/52*(kind==='property'&&!customFace?1.22:kind==='shine'&&!customFace?1.12:1);
  const nodes=(kind.startsWith('property')?propertyLayout:clusterLayout)(displayWords,focal,base,kind==='orbit'?W*.66:maxW,(value,s,isMain)=>{font(s,isMain?mainWeight:supportWeight,isMain?false:supportItalic,isMain?mainFace:supportFace);return ctx.measureText(value).width;},(kind==='orbit'||mixed)?supportFontSize*W/720:undefined,supportScale,kind==='property');
  if(mixed){
   const hero=nodes[0];
   const supporting=nodes.slice(1).flatMap(node=>{
    const count=Math.ceil(node.words.length/3);
    const perLine=Math.ceil(node.words.length/count);
    const side=Math.sign(node.y);
    return Array.from({length:count},(_,index)=>({
     ...node,words:node.words.slice(index*perLine,(index+1)*perLine),
     y:side*(hero.size*.53+node.size*.56)+node.size*1.16*(side<0?index-count+1:index)
    }));
   });
   nodes.splice(1,nodes.length-1,...supporting);
   layoutUrduCluster(nodes,node=>{
    font(node.size,node.main?mainWeight:supportWeight,node.main?false:supportItalic,node.main?mainFace:supportFace);
    const metrics=ctx.measureText(node.words.map(word=>word.text).join(' '));
    return {width:metrics.width,ascent:metrics.actualBoundingBoxAscent,descent:metrics.actualBoundingBoxDescent};
   },Math.max(base*.16,supportFontSize*W/720*.2));
  }
  if(kind==='editorial')layoutBalancedClusterY(nodes,node=>{
   font(node.size,node.main?mainWeight:supportWeight,node.main?false:supportItalic,node.main?mainFace:supportFace);
   const metrics=ctx.measureText(node.words.map(word=>word.text).join(' '));
   return {ascent:metrics.actualBoundingBoxAscent,descent:metrics.actualBoundingBoxDescent};
  },base*.1);
  if(kind==='shine')layoutBalancedClusterXY(nodes,node=>{
   font(node.size,node.main?mainWeight:supportWeight,node.main?false:supportItalic,node.main?mainFace:supportFace);
   const metrics=ctx.measureText(node.words.map(word=>word.text).join(' '));
   return {width:metrics.width,ascent:metrics.actualBoundingBoxAscent,descent:metrics.actualBoundingBoxDescent};
  },base*.12);
  const showAll=reveal==='phrase';
  for(const n of nodes){const visible=showAll?n.words:n.words.filter(w=>w.start<=t);if(!visible.length)continue;const value=visible.map(w=>w.text).join(' ');const isMain=n.main,p=ease((t-n.words[0].start)*7*motion),arrival=ease((t-c.start-(isMain?.055:n.y>0?.12:0))*7*motion);ctx.save();if(showAll||isMain)ctx.globalAlpha*=showAll?arrival:p;
   part=isMain?'main':n.y<0?'lead':'tail';
   ({bold,italic:forceItalic,underline}={...formatting,...options.partFormatting?.[part]});
   const offset=options.partPositions?.[part];
   if(offset)ctx.translate(offset.x*W/100,offset.y*H/100);
   let py=oy+n.y+(showAll?(1-clusterStart)*base*.12:(1-p)*base*.18);
   if(isMain){if(showAll&&!mixed){ctx.beginPath();ctx.rect(ox-maxW/2,py-n.size*.62,maxW,n.size*1.3);ctx.clip();py+=(1-arrival)*n.size*.45;}if(mixed)py+=(1-arrival)*n.size*.12;ctx.translate(ox,py);let fillColor=mixed&&!mixedHero?text:accent;
    if(kind==='shine'){
     font(n.size,mainWeight,false,mainFace);
     const width=ctx.measureText(value).width;
     const [red,green,blue]=rgb(accent),mix=(amount,alpha=1)=>`rgba(${Math.round(red+(255-red)*amount)},${Math.round(green+(255-green)*amount)},${Math.round(blue+(255-blue)*amount)},${alpha})`,shade=(amount,alpha=1)=>`rgba(${Math.round(red*amount)},${Math.round(green*amount)},${Math.round(blue*amount)},${alpha})`;
     const gloss=ctx.createLinearGradient(-width/2,-n.size*.46,width/2,n.size*.46);
     gloss.addColorStop(0,shade(.74,.98));
     gloss.addColorStop(.28,mix(.06,.99));
     gloss.addColorStop(.55,mix(.76,1));
     gloss.addColorStop(.76,mix(.22,.99));
     gloss.addColorStop(1,shade(.82,.98));
     ctx.fillStyle=gloss;ctx.globalAlpha*=.96;fill(value,0,0,n.size);
     ctx.strokeStyle=mix(.82,.5);ctx.lineWidth=Math.max(1,n.size*.014);ctx.strokeText(value,0,0);
     ctx.restore();
     continue;
    }
    write(value,0,0,n.size,fillColor,{family:mainFace,weight:mainWeight,negative:kind==='property-negative'||false});}
   else {
    const style={family:supportFace,weight:supportWeight,italic:supportItalic};
    if(showAll){
     write(value,ox+n.x,oy+n.y,n.size,text,style);
    }else{
     font(n.size,supportWeight,style.italic,supportFace);
     const ordered=rtl?[...n.words].reverse():n.words;
     const widths=ordered.map(w=>ctx.measureText(w.text).width);
     const space=ctx.measureText(' ').width;
     let left=ox+n.x-(widths.reduce((sum,width)=>sum+width,0)+space*(ordered.length-1))/2;
     ordered.forEach((w,i)=>{
      const alpha=ease((t-w.start)/wordRevealDuration(displayWords,displayWords.indexOf(w),1/(7*motion),c.end));
      if(alpha>0)write(w.text,left+widths[i]/2,oy+n.y,n.size,text,{...style,alpha});
      left+=widths[i]+space;
     });
    }
   }
   ctx.restore();
  }
 }else if(kind==='cotton-cloud'){
  const transition=wordTransition(words,t,motion);if(transition.index<0){ctx.restore();return;}
  const paintCloudWord=(index,alpha,outgoing=false)=>{const word=words[index],label=word.text;let size=safeSize(label,base,maxW*.58);font(size,650,true,face);const textWidth=ctx.measureText(label).width,cloudWidth=textWidth+size*.92,cloudHeight=size*1.42,halfW=cloudWidth/2,halfH=cloudHeight/2,elapsed=Math.max(0,t-word.start),settle=outgoing?1:ease(elapsed/(.25/Math.max(.25,motion))),float=Math.sin(elapsed*2.8+index)*size*.035;
   ctx.save();ctx.translate(ox,oy+float+(1-settle)*size*.24);ctx.scale(.88+.12*settle,1.07-.07*settle);ctx.globalAlpha*=alpha;ctx.fillStyle=accent;ctx.strokeStyle='#fff8fc';ctx.lineWidth=Math.max(2,size*.045);ctx.shadowColor='#d989b3';ctx.shadowBlur=size*.18;
   ctx.beginPath();ctx.moveTo(-halfW*.72,halfH*.44);ctx.bezierCurveTo(-halfW*1.03,halfH*.42,-halfW*1.04,halfH*.02,-halfW*.78,-halfH*.08);ctx.bezierCurveTo(-halfW*.82,-halfH*.46,-halfW*.45,-halfH*.62,-halfW*.27,-halfH*.35);ctx.bezierCurveTo(-halfW*.08,-halfH*.78,halfW*.25,-halfH*.75,halfW*.34,-halfH*.36);ctx.bezierCurveTo(halfW*.65,-halfH*.54,halfW*.92,-halfH*.32,halfW*.82,-halfH*.04);ctx.bezierCurveTo(halfW*1.05,halfH*.04,halfW*.96,halfH*.43,halfW*.66,halfH*.47);ctx.bezierCurveTo(halfW*.43,halfH*.68,-halfW*.43,halfH*.68,-halfW*.72,halfH*.44);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.shadowBlur=0;ctx.fillStyle=text;fill(label,0,size*.025,size);
   const star=(cx,cy,radius,color)=>{ctx.fillStyle=color;ctx.beginPath();for(let point=0;point<8;point++){const angle=-Math.PI/2+point*Math.PI/4,length=point%2?radius*.2:radius,px=cx+Math.cos(angle)*length,py=cy+Math.sin(angle)*length;if(point)ctx.lineTo(px,py);else ctx.moveTo(px,py);}ctx.closePath();ctx.fill();};
   star(-halfW*.74,-halfH*.55,size*.085,'#fff3ad');star(halfW*.77,-halfH*.36,size*.06,'#ffffff');ctx.restore();
  };
  if(transition.previous>=0&&transition.progress<1)paintCloudWord(transition.previous,1-transition.progress,true);
  paintCloudWord(transition.index,transition.progress);
 }else if(kind==='cloud-kiss'){
  const phrase=words.slice(0,3),value=phrase.map(word=>word.text).join(' '),focusIndex=focal<phrase.length?focal:focalWord(phrase);
  let size=safeSize(value,base,maxW*.74);font(size,650,true,face);const gap=ctx.measureText(' ').width,widths=phrase.map(word=>ctx.measureText(word.text).width),total=widths.reduce((sum,width)=>sum+width,0)+gap*Math.max(0,phrase.length-1),left=ox-total/2,float=Math.sin(Math.max(0,t-c.start)*2.6)*size*.025;
  let cursor=left;
  phrase.forEach((word,index)=>{const elapsed=t-word.start;if(elapsed<0){cursor+=widths[index]+gap;return;}const progress=ease(elapsed/wordRevealDuration(phrase,index,.26/Math.max(.25,motion),c.end)),px=cursor+widths[index]/2,py=oy+float+Math.sin(Math.max(0,elapsed)*3+index)*size*.018+(1-progress)*size*.16;cursor+=widths[index]+gap;ctx.save();ctx.translate(px,py);ctx.globalAlpha*=.18+.82*progress;ctx.fillStyle=index===active||index===focusIndex?accent:text;ctx.shadowColor=accent;ctx.shadowBlur=size*.13;fill(word.text,0,0,size);ctx.restore();});
  const decorProgress=ease((t-c.start)*4*Math.max(.25,motion)),cloudSize=Math.min(size*.18,W*.025);
  const cloud=(cx,cy,scale)=>{ctx.save();ctx.globalAlpha*=.78*decorProgress;ctx.fillStyle=text;ctx.shadowColor=accent;ctx.shadowBlur=cloudSize*.7;[[...[-.55,-.02,.5]],[0,-.28,.68],[.58,0,.46]].forEach(([dx,dy,radius])=>{ctx.beginPath();ctx.arc(cx+dx*cloudSize*scale,cy+dy*cloudSize*scale,cloudSize*radius*scale,0,Math.PI*2);ctx.fill();});ctx.fillRect(cx-cloudSize*.82*scale,cy,cloudSize*1.64*scale,cloudSize*.38*scale);ctx.restore();};
  const sparkle=(cx,cy,radius,color)=>{ctx.save();ctx.globalAlpha*=.88*decorProgress;ctx.fillStyle=color;ctx.beginPath();for(let point=0;point<8;point++){const angle=-Math.PI/2+point*Math.PI/4,length=point%2?radius*.22:radius;const px=cx+Math.cos(angle)*length,py=cy+Math.sin(angle)*length;if(point)ctx.lineTo(px,py);else ctx.moveTo(px,py);}ctx.closePath();ctx.fill();ctx.restore();};
  const heart=(cx,cy,radius)=>{ctx.save();ctx.globalAlpha*=.82*decorProgress;ctx.fillStyle=accent;ctx.beginPath();ctx.moveTo(cx,cy+radius*.78);ctx.bezierCurveTo(cx-radius*1.15,cy,cx-radius*.72,cy-radius*.86,cx,cy-radius*.24);ctx.bezierCurveTo(cx+radius*.72,cy-radius*.86,cx+radius*1.15,cy,cx,cy+radius*.78);ctx.fill();ctx.restore();};
  cloud(left-size*.18,oy-size*.5,.78);cloud(left+total+size*.2,oy+size*.42,.58);sparkle(left+total+size*.12,oy-size*.48,cloudSize*.72,'#fff0a8');sparkle(left-size*.08,oy+size*.52,cloudSize*.48,text);heart(left+total+size*.38,oy-size*.04,cloudSize*.55);
 }else if(kind==='script-contrast'){
  const phrase=words.slice(0,7),heroIndex=focal<phrase.length?focal:focalWord(phrase),heroWord=phrase[heroIndex],before=phrase.slice(0,heroIndex),after=phrase.slice(heroIndex+1),templateCase=letterCase==null||letterCase==='template',heroLabel=templateCase?heroWord.text.toUpperCase():heroWord.text;
  const heroFace=customFace?face:'Bebas Contrast',supportFace=fontPair?.support??(customFace?face:'Allura Contrast'),heroWeight=fontPair?.mainWeight??400,supportWeight=fontPair?.supportWeight??400,supportItalic=!!fontPair?.supportItalic;
  const supportMeta=group=>{if(!group.length)return null;const value=group.map(word=>word.text).join(' ');let size=base*.82*(supportFontSize/52),floor=Math.max(18,base*.46);font(size,supportWeight,supportItalic,supportFace);while(ctx.measureText(value).width>maxW*.78&&size>floor){size=Math.max(floor,size*.93);font(size,supportWeight,supportItalic,supportFace);}const metrics=ctx.measureText(value);return {value,size,width:metrics.width,ascent:metrics.actualBoundingBoxAscent??size*.48,descent:metrics.actualBoundingBoxDescent??size*.22};},lead=supportMeta(before),tail=supportMeta(after),longestSupport=Math.max(lead?.width??0,tail?.width??0);
  let heroSize=base*1.18;font(heroSize,heroWeight,false,heroFace);while(ctx.measureText(heroLabel).width>maxW*.72&&heroSize>16){heroSize*=.93;font(heroSize,heroWeight,false,heroFace);}let heroMetrics=ctx.measureText(heroLabel),heroWidth=heroMetrics.width;
  const preliminaryWidth=Math.min(maxW*.84,Math.max(heroWidth+heroSize*.52,longestSupport*1.18)),targetHeroWidth=preliminaryWidth*.78;if(heroWidth<targetHeroWidth&&heroSize<base*1.36){heroSize=Math.min(base*1.36,heroSize*targetHeroWidth/Math.max(1,heroWidth));font(heroSize,heroWeight,false,heroFace);heroMetrics=ctx.measureText(heroLabel);heroWidth=heroMetrics.width;}
  const ascent=heroMetrics.actualBoundingBoxAscent??heroSize*.58,descent=heroMetrics.actualBoundingBoxDescent??heroSize*.18,paddingY=heroSize*.13,blockTop=-ascent-paddingY,blockBottom=descent+paddingY,blockWidth=Math.min(maxW*.84,Math.max(heroWidth+heroSize*.52,longestSupport*1.18)),blockHeight=blockBottom-blockTop,arrival=ease((t-c.start)/(.3/Math.max(.25,motion))),blockInk=contrast([255,255,255],rgb(accent))>=contrast([15,10,20],rgb(accent))?'#ffffff':'#0f0a14';
  ctx.save();ctx.translate(ox,oy);ctx.scale(.9+.1*arrival,1);ctx.globalAlpha*=.18+.82*arrival;ctx.fillStyle=accent;ctx.fillRect(-blockWidth/2,blockTop,blockWidth,blockHeight);ctx.fillStyle=blockInk;ctx.shadowColor='rgba(0,0,0,.25)';ctx.shadowBlur=heroSize*.025;part='main';fill(heroLabel,0,0,heroSize);ctx.restore();
  const support=(meta,above)=>{if(!meta)return;const inset=blockWidth*.07,gap=base*.12,x=above?ox-blockWidth/2+inset+meta.width/2:ox+blockWidth/2-inset-meta.width/2,y=above?oy+blockTop-gap-meta.descent:oy+blockBottom+gap+meta.ascent,direction=above?-1:1;ctx.save();ctx.translate(x+direction*(1-arrival)*base*.18,y);ctx.globalAlpha*=.12+.88*arrival;ctx.fillStyle=text;ctx.shadowColor='rgba(0,0,0,.28)';ctx.shadowBlur=meta.size*.025;part=above?'lead':'tail';font(meta.size,supportWeight,supportItalic,supportFace);fill(meta.value,0,0,meta.size);ctx.restore();};
  support(lead,true);support(tail,false);
 }else if(kind==='gaming-kinetic'){
  const stack=words.slice(0,4),boxedIndex=focal<stack.length?focal:focalWord(stack);
  let s=base,split=stack.length>2?2:stack.length,rows=[stack.slice(0,split),stack.slice(split)].filter(row=>row.length);
  const scaleFor=index=>index===boxedIndex?1.04:.72*(supportFontSize/52);
  const heroFace=customFace?face:'Anton Gaming',supportFace=fontPair?.support??(customFace?face:'Montserrat Gaming'),heroWeight=fontPair?.mainWeight??400,supportWeight=fontPair?.supportWeight??600,supportItalic=!!fontPair?.supportItalic;
  const wordMetrics=(word,size)=>{const index=stack.indexOf(word),wordSize=size*scaleFor(index),isBoxed=index===boxedIndex,wordFace=isBoxed?heroFace:supportFace,wordWeight=isBoxed?heroWeight:supportWeight;font(wordSize,wordWeight,isBoxed?false:supportItalic,wordFace);const metrics=ctx.measureText(word.text),textWidth=metrics.width,boxPadding=wordSize*.065,ascent=metrics.actualBoundingBoxAscent??wordSize*.58,descent=metrics.actualBoundingBoxDescent??wordSize*.18;return {index,wordSize,wordFace,wordWeight,textWidth,boxPadding,boxTop:-ascent-boxPadding,boxHeight:ascent+descent+boxPadding*2,visualWidth:textWidth+(isBoxed?boxPadding*2:0)};};
  const rowWidth=(row,size)=>row.reduce((sum,word)=>sum+wordMetrics(word,size).visualWidth,0)+Math.max(0,row.length-1)*size*.14;
  const sizeFloor=Math.max(16,base*.62);while(rows.some(row=>rowWidth(row,s)>maxW)&&s>sizeFloor)s=Math.max(sizeFloor,s*.93);
  rows.forEach((row,rowIndex)=>{
   let cursor=ox-rowWidth(row,s)/2;
   row.forEach(word=>{
    const {index,wordSize,wordFace,wordWeight,textWidth,boxPadding,boxTop,boxHeight,visualWidth}=wordMetrics(word,s),isBoxed=index===boxedIndex,px=cursor+visualWidth/2;cursor+=visualWidth+s*.14;
    const elapsed=t-word.start;if(elapsed<0)return;
    const progress=ease(elapsed/wordRevealDuration(stack,index,.2/Math.max(.25,motion),c.end));
    const py=oy+(rowIndex-(rows.length-1)/2)*s*1.2,entry=index%3,dx=entry===0?-(1-progress)*s*.62:entry===1?(1-progress)*s*.62:0,dy=entry===2?(1-progress)*s*.5:0;
    ctx.save();ctx.translate(px+dx,py+dy);ctx.globalAlpha*=.15+.85*progress;
    if(isBoxed){ctx.fillStyle=accent;ctx.fillRect(-(textWidth+boxPadding*2)/2,boxTop,textWidth+boxPadding*2,boxHeight);ctx.fillStyle='#101112';}
    else{ctx.fillStyle=text;ctx.shadowColor='#050607';ctx.shadowBlur=wordSize*.08;ctx.shadowOffsetY=wordSize*.035;}
    font(wordSize,wordWeight,isBoxed?false:supportItalic,wordFace);fill(word.text,0,0,wordSize);ctx.restore();
   });
  });
 }else if(kind==='neon-edge'){
  const transition=wordTransition(words,t,motion);if(transition.index<0){ctx.restore();return;}
  const paintWave=(index,alpha,outgoing=false)=>{const word=words[index],label=letterCase==='template'?word.text.toUpperCase():word.text;let s=base*1.12;font(s,400);while(ctx.measureText(label).width>maxW*.88&&s>12){s*=.93;font(s,400);}const glyphs=[...label],widths=glyphs.map(glyph=>ctx.measureText(glyph).width),total=widths.reduce((sum,width)=>sum+width,0),elapsed=Math.max(0,t-word.start),settle=outgoing?1:ease(elapsed/(.22/Math.max(.25,motion)));
   let cursor=-total/2;ctx.save();ctx.translate(ox,oy);ctx.globalAlpha*=alpha;ctx.scale(.9+.1*settle,.9+.1*settle);
   glyphs.forEach((glyph,glyphIndex)=>{const width=widths[glyphIndex],px=cursor+width/2,wave=Math.sin(elapsed*9+glyphIndex*.82)*s*.075*settle;cursor+=width;ctx.save();ctx.translate(px,wave);ctx.rotate(Math.sin(elapsed*7+glyphIndex*.65)*.018*settle);ctx.save();ctx.globalAlpha*=.72;ctx.fillStyle=accent;ctx.shadowColor=accent;ctx.shadowBlur=s*.34;ctx.fillText(glyph,0,0);ctx.restore();ctx.fillStyle=text;ctx.shadowColor=accent;ctx.shadowBlur=s*.14;fill(glyph,0,0,s);ctx.restore();});ctx.restore();
  };
  if(transition.previous>=0&&transition.progress<1)paintWave(transition.previous,1-transition.progress,true);
  paintWave(transition.index,transition.progress);
 }else if(kind==='glitch-punch'){
  const transition=wordTransition(words,t,motion);if(transition.index<0){ctx.restore();return;}
  const paintGlitch=(index,alpha)=>{const word=words[index],templateCase=letterCase==null||letterCase==='template',label=templateCase?word.text.toLowerCase():word.text,elapsed=Math.max(0,t-word.start);let s=base;font(s,700,false,face,templateCase);while(ctx.measureText(label).width>maxW*.8&&s>12){s*=.93;font(s,700,false,face,templateCase);}const width=ctx.measureText(label).width,settle=ease(elapsed/(.2/Math.max(.25,motion))),direction=index%2?-1:1,jitter=(1-settle)*Math.sin(elapsed*46)*s*.055,panelWidth=width+s*.64,panelHeight=s*.92;
   ctx.save();ctx.translate(ox+direction*(1-settle)*W*.14+jitter,oy);ctx.scale(.94+.06*settle,1);ctx.globalAlpha*=alpha;font(s,700,false,face,templateCase);
   ctx.fillStyle='rgba(3,8,15,.76)';ctx.fillRect(-panelWidth/2,-panelHeight/2,panelWidth,panelHeight);
   ctx.save();ctx.globalAlpha*=.42;ctx.shadowBlur=0;ctx.fillStyle='#ff2aa3';ctx.fillText(label,-s*.032,s*.018);ctx.fillStyle=accent;ctx.fillText(label,s*.032,-s*.018);ctx.restore();
   ctx.fillStyle=text;ctx.shadowColor='rgba(0,0,0,.72)';ctx.shadowBlur=s*.035;ctx.shadowOffsetY=s*.018;fill(label,0,0,s);
   if(settle<.98)for(let slice=0;slice<2;slice++){const lineY=(-.18+slice*.3)*s,offset=direction*(1-settle)*s*(.11+slice*.04);ctx.save();ctx.beginPath();ctx.rect(-width/2-s*.03,lineY,width+s*.06,s*.055);ctx.clip();ctx.globalAlpha*=.8;ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.fillStyle=slice?accent:'#ff4aa9';ctx.fillText(label,offset,0);ctx.restore();}
   const left=-panelWidth/2,right=panelWidth/2,top=-panelHeight/2,bottom=panelHeight/2,corner=s*.18;ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.lineWidth=Math.max(1.5,s*.018);
   ctx.strokeStyle=accent;ctx.beginPath();ctx.moveTo(left,top+corner);ctx.lineTo(left,top);ctx.lineTo(left+corner,top);ctx.moveTo(right-corner,bottom);ctx.lineTo(right,bottom);ctx.lineTo(right,bottom-corner);ctx.stroke();
   ctx.strokeStyle='#ff2aa3';ctx.beginPath();ctx.moveTo(right-corner,top);ctx.lineTo(right,top);ctx.lineTo(right,top+corner);ctx.moveTo(left,bottom-corner);ctx.lineTo(left,bottom);ctx.lineTo(left+corner,bottom);ctx.stroke();
   ctx.fillStyle=accent;ctx.globalAlpha*=.72;ctx.fillRect(-width/2,bottom+s*.085,width*settle,Math.max(2,s*.018));ctx.restore();
  };
  if(transition.previous>=0&&transition.progress<1)paintGlitch(transition.previous,1-transition.progress);
  paintGlitch(transition.index,transition.progress);
 }else if(kind==='blur-scan'){
  const transition=wordTransition(words,t,motion);if(transition.index<0){ctx.restore();return;}
  const paintBlurScan=(index,alpha,outgoing=false)=>{const word=words[index],label=letterCase==null||letterCase==='template'?word.text.toLowerCase():word.text,elapsed=Math.max(0,t-word.start);let size=base;font(size,100);while(ctx.measureText(label).width>maxW*.86&&size>12){size*=.93;font(size,100);}const width=ctx.measureText(label).width,settle=outgoing?1:ease(elapsed/(.18/Math.max(.25,motion))),drift=(1-settle)*size*.08;
   ctx.save();ctx.translate(ox+drift,oy);ctx.scale(.94+.06*settle,.98+.02*settle);ctx.globalAlpha*=alpha;
   ctx.save();ctx.globalAlpha*=.32;ctx.filter=`blur(${Math.max(1,size*.075)}px)`;ctx.fillStyle=accent;ctx.fillText(label,-size*.055,0);ctx.fillStyle='#ff5b9e';ctx.fillText(label,size*.05,0);ctx.restore();
   ctx.fillStyle=text;ctx.shadowColor='#07090d';ctx.shadowBlur=size*.075;fill(label,0,0,size);
   for(let slice=0;slice<4;slice++){const lineY=(-.3+slice*.2)*size+Math.sin(elapsed*15+slice*1.7)*size*.025,offset=Math.sin(elapsed*22+slice*2.1)*size*.045;ctx.save();ctx.beginPath();ctx.rect(-width/2-size*.04,lineY,width+size*.08,size*.06);ctx.clip();ctx.globalAlpha*=.72;ctx.shadowBlur=0;ctx.fillStyle=slice%2?accent:'#ffffff';ctx.fillText(label,offset,0);ctx.restore();}
   ctx.save();ctx.globalAlpha*=.62;ctx.fillStyle=accent;ctx.fillRect(-width/2-size*.16,-size*.24,size*.11,Math.max(2,size*.018));ctx.fillRect(width/2+size*.04,size*.24,size*.18,Math.max(2,size*.018));ctx.restore();ctx.restore();
  };
  if(transition.previous>=0&&transition.progress<1)paintBlurScan(transition.previous,1-transition.progress,true);
  paintBlurScan(transition.index,transition.progress);
 }else if(kind==='akira-stack'){
  const stack=words.slice(0,2),templateCase=letterCase==null||letterCase==='template',labels=stack.map(word=>templateCase?word.text.toLocaleUpperCase():word.text),maxWidth=W*.82;
  const sizes=labels.map((label,index)=>{let current=base*(index?.98:.84);font(current,800,false,face);while(ctx.measureText(label).width>maxWidth&&current>16){current*=.93;font(current,800,false,face);}return current;}),lineGap=base*.08,firstHeight=sizes[0]??base*.84,secondHeight=sizes[1]??0,totalHeight=stack.length>1?firstHeight*.7+lineGap+secondHeight*.7:firstHeight;
  stack.forEach((word,index)=>{const elapsed=t-word.start;if(elapsed<0)return;const size=sizes[index],label=labels[index],duration=.24/Math.max(.25,motion),progress=ease(elapsed/duration),impact=Math.sin(Math.PI*Math.min(1,elapsed/duration))*(1-progress),direction=index?-1:1,yOffset=stack.length>1?(index?-totalHeight/2+firstHeight*.7+lineGap+secondHeight*.35:-totalHeight/2+firstHeight*.35):0;
   font(size,800,false,face);const width=ctx.measureText(label).width,offset=options.partPositions?.[index?'tail':'lead'];part='main';ctx.save();if(offset)ctx.translate(offset.x*W/100,offset.y*H/100);ctx.translate(ox+direction*(1-progress)*W*.2-direction*impact*size*.09,oy+yOffset);ctx.scale(.82+.18*progress+.045*impact,1.12-.12*progress-.035*impact);ctx.globalAlpha*=.08+.92*progress;ctx.fillStyle=index?accent:text;ctx.shadowColor='rgba(4,6,9,.72)';ctx.shadowBlur=size*.075;ctx.shadowOffsetY=size*.035;fill(label,0,0,size);if(index===1){ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.globalAlpha*=.72;ctx.fillRect(-width/2,size*.49,width*progress,Math.max(2,size*.032));}ctx.restore();
  });
 }else if(kind==='signature-stack'){
  const phrase=words.slice(0,5).map(word=>({...word,text:letterCase==='template'?word.text.toUpperCase():word.text})),split=Math.ceil(phrase.length/2),rows=[phrase.slice(0,split),phrase.slice(split)].filter(row=>row.length),focusIndex=focal<phrase.length?focal:focalWord(phrase),accentRow=rows.findIndex(row=>row.includes(phrase[focusIndex])),maxWidth=W*.82;
  let size=base;
  const rowValue=row=>row.map(word=>word.text).join(' '),measureRow=(row,currentSize)=>{font(currentSize,900,false,face);return ctx.measureText(rowValue(row)).width;};
  while(rows.some(row=>measureRow(row,size)>maxWidth)&&size>16)size*=.93;
  rows.forEach((row,rowIndex)=>{const value=rowValue(row),width=measureRow(row,size),start=row[0].start,progress=ease((t-start)/(.22/Math.max(.25,motion)));if(t<start)return;const direction=rowIndex%2?-1:1,py=oy+(rowIndex-(rows.length-1)/2)*size*.78,colour=rowIndex===accentRow?accent:text;
   ctx.save();ctx.translate(ox+direction*(1-progress)*W*.14,py);ctx.globalAlpha*=.15+.85*progress;font(size,900,false,face);
   ctx.fillStyle=colour;ctx.shadowColor='rgba(0,0,0,.68)';ctx.shadowBlur=size*.025;ctx.shadowOffsetY=size*.018;fill(value,0,0,size);
   if(rowIndex===accentRow){ctx.save();ctx.globalAlpha*=.14;ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.beginPath();ctx.rect(-width/2-size*.025,-size*.31,width+size*.05,size*.14);ctx.clip();ctx.fillStyle='#ffffff';ctx.fillText(value,0,0);ctx.restore();}
   ctx.restore();
  });
 }else if(kind==='tall-kinetic'){
  const phrase=words.slice(0,4).map(word=>({...word,text:letterCase==='template'?word.text.toUpperCase():word.text})),split=Math.ceil(phrase.length/2),rows=[phrase.slice(0,split),phrase.slice(split)].filter(row=>row.length),focusIndex=focal<phrase.length?focal:focalWord(phrase),maxWidth=W*.76;
  let size=base;
  const metricsFor=(word,currentSize)=>{font(currentSize,400,false,face);return ctx.measureText(word.text).width;},wordGap=currentSize=>currentSize*.18,rowWidth=(row,currentSize)=>row.reduce((sum,word)=>sum+metricsFor(word,currentSize),0)+Math.max(0,row.length-1)*wordGap(currentSize);
  while(rows.some(row=>rowWidth(row,size)>maxWidth)&&size>16)size*=.92;
  rows.forEach((row,rowIndex)=>{let cursor=ox-rowWidth(row,size)/2+(rowIndex%2?W*.018:-W*.018),py=oy+(rowIndex-(rows.length-1)/2)*size*.82;
   row.forEach(word=>{const index=phrase.indexOf(word),width=metricsFor(word,size),px=cursor+width/2,elapsed=t-word.start,progress=ease(elapsed/wordRevealDuration(phrase,index,.2/Math.max(.25,motion),c.end));cursor+=width+wordGap(size);if(elapsed<0)return;ctx.save();ctx.beginPath();ctx.rect(px-width/2-size*.06,py-size*.64,width+size*.12,size*1.28);ctx.clip();ctx.translate(px,py+(1-progress)*size*.72);ctx.globalAlpha*=.15+.85*progress;ctx.fillStyle=index===focusIndex?accent:text;ctx.shadowColor='#050607';ctx.shadowBlur=size*.095;ctx.shadowOffsetY=size*.04;fill(word.text,0,0,size);ctx.restore();});
  });
 }else if(kind==='meme-impact'){
  const displayWords=words.slice(0,4).map(word=>({...word,text:letterCase==='template'?word.text.toUpperCase():word.text}));
  let s=base,rows=lines(displayWords,s,maxW,700);
  while(rows.length>2&&s>12){s*=.9;rows=lines(displayWords,s,maxW,700);}
  rows.forEach((row,rowIndex)=>{
   font(s,700);const total=row.reduce((sum,item)=>sum+item.width+item.space,0)-(row.at(-1)?.space||0);
   let cursor=ox-total/2;
   row.forEach(item=>{
    const index=displayWords.indexOf(item.w),elapsed=t-words[index].start,progress=Math.max(0,Math.min(1,elapsed/wordRevealDuration(words,index,.16/Math.max(.25,motion),c.end)));
    const px=cursor+item.width/2,py=oy+(rowIndex-(rows.length-1)/2)*s*1.05;cursor+=item.width+item.space;
    if(progress<=0)return;
    const scale=index===active?1+.1*Math.sin(Math.PI*progress):1;
    ctx.save();ctx.translate(px,py);ctx.scale(scale,scale);ctx.globalAlpha*=.35+.65*ease(progress);ctx.strokeStyle='#050505';ctx.lineWidth=Math.max(s*.13,stroke*W/720);ctx.strokeText(item.w.text,0,0);ctx.fillStyle=index===active?accent:text;fill(item.w.text,0,0,s);ctx.restore();
   });
  });
 }else if(kind==='condensed'){
  const visible=words.slice(0,active+1),full=words.map(w=>({...w,text:letterCase==='template'?w.text.toUpperCase():w.text}));let s=base;let rows=lines(full,s,maxW,900);while((rows.length>3||rows.some(row=>row.some(word=>word.width>maxW)))&&s>1){s*=.88;rows=lines(full,s,maxW,900);}rows.forEach((row,ri)=>{const shown=row.filter(v=>full.indexOf(v.w)<=active),line=shown.map(v=>v.w.text).join(' ');if(!line)return;const py=oy+(ri-(rows.length-1)/2)*s*.95;const keyword=row.some(v=>full.indexOf(v.w)===focal);write(line,ox+(ri%2?W*.012:-W*.012),py,s,keyword?accent:text,{weight:900});});
 }else{
  const weight=kind==='flow'||kind==='strip'||kind==='clean'?400:700;
  let s=base,rows=lines(words,s,maxW,weight,kind==='flow');while((rows.length>3||rows.some(row=>row.some(word=>word.width>maxW)))&&s>1){s*=.9;rows=lines(words,s,maxW,weight,kind==='flow');}rows.forEach((row,ri)=>{const total=row.reduce((a,v)=>a+v.width+v.space,0)-(row.at(-1)?.space||0);let cursor=ox-total/2;for(const v of (rtl?[...row].reverse():row)){const {w,index,width,space}=v,px=cursor+width/2,py=oy+(ri-(rows.length-1)/2)*s*1.32;cursor+=width+space;if(kind==='flow'&&t<w.start)continue;const p=ease((t-w.start)/wordRevealDuration(words,index,1/(7*motion),c.end)),isActive=index===active;
    if(kind==='strip'&&isActive){pill(px,py,width+s*.26,s*1.2,accent);write(w.text,px,py-(1-enter)*s*.12,s,contrast([255,255,255],rgb(accent))>contrast([23,26,24],rgb(accent))?'#ffffff':'#171a18',{weight:400});}
    else write(w.text,px,py,s,kind==='clean'&&isActive?accent:text,{weight:kind==='flow'||kind==='strip'||kind==='clean'?400:700,italic:kind==='flow',alpha:p});
   }});
 }
 ctx.restore();
}
