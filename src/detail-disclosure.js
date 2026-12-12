const disclosureSelector = 'details:is(.release-credits,.album-booklet,.story-note,.edition-facts,.printed-history,.song)';

function margins(element) {
 const style=getComputedStyle(element);
 return parseFloat(style.marginTop)+parseFloat(style.marginBottom);
}

function foldedHeight(details,summary) {
 const style=getComputedStyle(details);
 return summary.offsetHeight+margins(summary)+
  parseFloat(style.paddingTop)+parseFloat(style.paddingBottom)+
  parseFloat(style.borderTopWidth)+parseFloat(style.borderBottomWidth);
}

export function animateDetailDisclosures(dialog) {
 const running=new Map(), preference=matchMedia('(prefers-reduced-motion: reduce)');
 const settle=(details,state)=>{
  running.delete(details);
  clearTimeout(state.timer);
  details.open=state.open;
  state.effect.cancel();
  delete details.dataset.folding;
  delete details.dataset.disclosureClosing;
  for(const node of state.inert)node.inert=false;
 };

 // The browser still supplies summary focus and its Enter/Space click.
 // Listen on the dialog so booklets inserted after layout get the same behavior.
 const click=event=>{
  if(event.defaultPrevented||event.button!==0||!(event.target instanceof Element))return;
  const summary=event.target.closest('summary'),details=summary?.parentElement;
  if(!details?.matches(disclosureSelector)||event.target.closest('a,button,input,select,textarea,[contenteditable=true]'))return;
  const previous=running.get(details);
  const open=!(previous?.open??details.open);
  if(preference.matches||document.documentElement.dataset.motion==='off'||typeof details.animate!=='function'){
   if(previous){event.preventDefault();previous.open=open;settle(details,previous);}
   return;
  }
  event.preventDefault();
  // Sample the current visual size so a quick reversal starts from the same frame.
  const from=details.offsetHeight;
  if(previous){
   clearTimeout(previous.timer);
   previous.effect.cancel();
   for(const node of previous.inert)node.inert=false;
  }
  details.dataset.folding='';
  details.toggleAttribute('data-disclosure-closing',!open);
  details.open=true;
  const to=open?details.offsetHeight:foldedHeight(details,summary);
  const inert=[];
  // Keep the native content rendered while it folds, but don't trap focus in it.
  if(!open){
   if(document.activeElement!==summary&&details.contains(document.activeElement))summary.focus({preventScroll:true});
   for(const child of details.children)if(child!==summary&&!child.inert){child.inert=true;inert.push(child);}
  }
  const duration=Math.min(300,Math.max(145,Math.abs(to-from)*.55));
  const effect=details.animate([{height:from+'px'},{height:to+'px'}],{
   duration,
   easing:open?'cubic-bezier(.22,.75,.30,1)':'cubic-bezier(.36,.03,.35,1)',fill:'both',
  });
  const state={open,effect,inert};
  const finish=()=>{if(running.get(details)===state)settle(details,state);};
  running.set(details,state);
  effect.onfinish=finish;
  state.timer=setTimeout(finish,duration+85);
 };
 const settleAll=()=>{for(const [details,state] of running)settle(details,state);};
 dialog.addEventListener('click',click);
 preference.addEventListener('change',settleAll);
 return ()=>{
  dialog.removeEventListener('click',click);
  preference.removeEventListener('change',settleAll);
  settleAll();
 };
}
