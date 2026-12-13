const clamp=value=>Math.max(0,Math.min(100,Number(value)));

export function setCuePosition(placements,key,x,y){
 const previous=placements.get(key)??{};
 const position={x:clamp(x),y:clamp(y)};
 placements.set(key,{...previous,position});
 return position;
}

export function setCuePartPosition(placements,key,part,x,y){
 const previous=placements.get(key)??{};
 const partPositions={...(previous.partPositions??{}),[part]:{x:Number(x),y:Number(y)}};
 placements.set(key,{...previous,partPositions});
 return partPositions[part];
}

export function resolveCuePosition(placements,key,fallback){
 return placements.get(key)?.position??fallback;
}

export function resolveCuePartPositions(placements,key,fallback={}){
 return {...fallback,...(placements.get(key)?.partPositions??{})};
}
