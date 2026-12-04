export function horizontalWheelDirection({deltaX=0,deltaY=0,ctrlKey=false,metaKey=false}={}){
 return !ctrlKey&&!metaKey&&Math.abs(deltaX)>=12&&Math.abs(deltaX)>1.45*Math.abs(deltaY)?Math.sign(deltaX):0;
}
export function crateKeyDirection({key,altKey,ctrlKey,metaKey,shiftKey}={},insideCrate){
 return insideCrate&&!altKey&&!ctrlKey&&!metaKey&&!shiftKey?(key==='ArrowRight'?1:key==='ArrowLeft'?-1:0):0;
}
export function recordIdFromHash(hash){
 const id=Number(/^#record-(\d+)$/.exec(hash)?.[1]);
 return Number.isSafeInteger(id)&&id>0?id:0;
}
export function focusableSectionForRatio(positions, marker){
 let current=null,last=-Infinity;
 for(const [id,y] of positions)if(y<=marker&&y>last){current=id;last=y;}
 return current;
}
