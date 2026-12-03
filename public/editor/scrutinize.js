const FILLERS=new Set(['um','umm','uh','uhh','erm','er','hmm','ah','aah','matlab','yaani','yani']);
const RESTART_PHRASES=[/\b(?:sorry|wait|no)\b.*\b(?:again|restart|start over)\b/i,/\b(?:let me|lemme)\s+(?:start|try|do)\s+(?:that\s+)?again\b/i,/\b(?:scratch that|one more time|take two)\b/i];

const clean=value=>String(value??'').toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu,'').trim();
const round=value=>Math.round(value*1000)/1000;

export function normalizeCuts(ranges,duration=Infinity){
 const sorted=ranges.map(range=>({start:Math.max(0,Number(range.start)),end:Math.min(duration,Number(range.end)),reason:range.reason??'manual'}))
  .filter(range=>Number.isFinite(range.start)&&Number.isFinite(range.end)&&range.end-range.start>=.02)
  .sort((a,b)=>a.start-b.start||a.end-b.end);
 const merged=[];
 for(const range of sorted){
  const previous=merged.at(-1);
  if(previous&&range.start<=previous.end+.025){previous.end=Math.max(previous.end,range.end);previous.reason=previous.reason===range.reason?previous.reason:'mixed';}
  else merged.push({...range});
 }
 return merged.map(range=>({...range,start:round(range.start),end:round(range.end)}));
}

function wordCut(words,index,length=1){
 const first=words[index],last=words[index+length-1];
 const before=words[index-1]?.end??first.start,after=words[index+length]?.start??last.end;
 return {start:Math.max(first.start,before+.015),end:Math.min(last.end,after-.015)};
}

export function analyzeTranscript(captions,{pauseThreshold=.8}={}){
 const issues=[];
 captions.forEach((caption,captionIndex)=>{
  const words=(caption.words?.length?caption.words:[]).filter(word=>Number.isFinite(word.start)&&Number.isFinite(word.end));
  for(let wordIndex=0;wordIndex<words.length;wordIndex++){
   const token=clean(words[wordIndex].text);
   const previous=clean(words[wordIndex-1]?.text);
   if(token&&FILLERS.has(token)){
    const range=wordCut(words,wordIndex);
    issues.push({id:`f-${captionIndex}-${wordIndex}`,type:'filler',label:'Filler',captionIndex,wordIndex,text:words[wordIndex].text,start:range.start,end:range.end,selected:true});
   }else if(token&&previous&&token===previous){
    const range=wordCut(words,wordIndex);
    issues.push({id:`r-${captionIndex}-${wordIndex}`,type:'repeat',label:'Repeated word',captionIndex,wordIndex,text:words[wordIndex].text,start:range.start,end:range.end,selected:true});
   }
   const next=words[wordIndex+1];
   if(next&&next.start-words[wordIndex].end>=pauseThreshold){
    const start=words[wordIndex].end+.12,end=next.start-.12;
    if(end-start>=.18)issues.push({id:`p-${captionIndex}-${wordIndex}`,type:'pause',label:'Long pause',captionIndex,wordIndex,text:`${(next.start-words[wordIndex].end).toFixed(1)}s silence`,start,end,selected:true});
   }
  }
  if(RESTART_PHRASES.some(pattern=>pattern.test(caption.text))){
   issues.push({id:`b-${captionIndex}`,type:'bad-take',label:'Possible bad take',captionIndex,wordIndex:null,text:caption.text,start:caption.start,end:caption.end,selected:true});
  }
 });
 return issues.map(issue=>({...issue,start:round(issue.start),end:round(issue.end)}));
}

export function applyScrutiny(captions,issues,lineIndexes,duration){
 const fullLines=new Set(lineIndexes);
 const selected=issues.filter(issue=>issue.selected&&!fullLines.has(issue.captionIndex));
 const wordRemovals=new Map();
 const ranges=[];
 for(const issue of selected)if(issue.type==='bad-take')fullLines.add(issue.captionIndex);
 for(const index of fullLines){const caption=captions[index];if(caption)ranges.push({start:caption.start,end:caption.end,reason:'line'});}
 for(const issue of selected){
  if(issue.type==='bad-take')continue;
  ranges.push({start:issue.start,end:issue.end,reason:issue.type});
  if(issue.type!=='pause'&&issue.wordIndex!==null){
   const indexes=wordRemovals.get(issue.captionIndex)??new Set();indexes.add(issue.wordIndex);wordRemovals.set(issue.captionIndex,indexes);
  }
 }
 const next=captions.flatMap((caption,captionIndex)=>{
  if(fullLines.has(captionIndex))return [];
  const removed=wordRemovals.get(captionIndex);
  if(!removed?.size)return [{...caption,words:caption.words?.map(word=>({...word}))}];
  const words=(caption.words??[]).filter((_,index)=>!removed.has(index)).map(word=>({...word}));
  if(!words.length)return [];
  return [{...caption,text:words.map(word=>word.text).join(' '),words,start:words[0].start,end:words.at(-1).end,timingSource:caption.timingSource??'provider'}];
 });
 return {captions:next,cuts:normalizeCuts(ranges,duration)};
}

export function sourceToEditedTime(sourceTime,cuts){
 let removed=0;
 for(const cut of cuts){
  if(sourceTime>=cut.end)removed+=cut.end-cut.start;
  else if(sourceTime>cut.start){removed+=sourceTime-cut.start;break;}
  else break;
 }
 return Math.max(0,sourceTime-removed);
}

export function editedDuration(duration,cuts){return sourceToEditedTime(duration,cuts);}

export function remapCaptions(captions,cuts){
 return captions.map(caption=>{
  const words=caption.words?.map(word=>({...word,start:sourceToEditedTime(word.start,cuts),end:sourceToEditedTime(word.end,cuts)})).filter(word=>word.end>word.start+.005);
  const start=sourceToEditedTime(caption.start,cuts),end=sourceToEditedTime(caption.end,cuts);
  return {...caption,start,end,words};
 }).filter(caption=>caption.text.trim()&&caption.end>caption.start+.005);
}

export function cutAt(time,cuts){return cuts.find(cut=>time>=cut.start-.01&&time<cut.end-.005)??null;}
