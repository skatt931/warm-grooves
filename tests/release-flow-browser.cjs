async (page,base='http://127.0.0.1:4173')=>{
 const assert=(ok,message)=>{if(!ok)throw Error(message);};
 await page.addInitScript(()=>{localStorage.setItem('vinyl-language','uk');localStorage.setItem('vinyl-motion','on');});
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto(base+'/#record-773190');
 const dialog=page.locator('#detail-dialog');
 await dialog.locator('#album-tracks').waitFor();
 const ids=['album-history','album-photos','album-tracks'];
 for(const width of [390,1280]){
  await page.setViewportSize({width,height:844});
  const order=await dialog.evaluate((el,ids)=>{
   const nodes=ids.map(id=>el.querySelector('#'+id));return nodes.every((node,i)=>!i||
    node.getBoundingClientRect().top>nodes[i-1].getBoundingClientRect().bottom&&Boolean(nodes[i-1].compareDocumentPosition(node)&Node.DOCUMENT_POSITION_FOLLOWING));
  },ids);
  assert(order,'History → Photos → Tracks in visual and DOM order at '+width);
  for(const id of ids){
   const target=await dialog.evaluate((el,id)=>{
    document.querySelector('[data-section="'+id+'"][aria-controls]').click();
    const d=document.querySelector('#detail-dialog'),chrome=d.querySelector('.detail-chrome'),section=d.querySelector('#'+id);
    return {selected:document.activeElement?.id,top:section.getBoundingClientRect().top,bottom:chrome.getBoundingClientRect().bottom,max:d.scrollHeight-d.clientHeight,scroll:d.scrollTop};
   },id);
   assert(target.selected===id,'Navigation focuses '+id+' at '+width);
   assert(Math.abs(target.top-target.bottom-10)<=2||Math.abs(target.max-target.scroll)<=2,'Navigation reveals heading below sticky rail '+id+' at '+width);
   await page.waitForFunction(id=>document.querySelector('.insert-nav [aria-current="location"]')?.dataset.section===id,id,{polling:35});
  }
 }
 await dialog.evaluate(el=>{el.scrollTop=el.scrollHeight;});
 await page.waitForFunction(()=>document.querySelector('.insert-nav [aria-current="location"]')?.dataset.section==='album-tracks',null,{polling:35});
 await page.emulateMedia({reducedMotion:'no-preference'});
 const smooth=await dialog.evaluate(()=>{
  const dialog=document.querySelector('#detail-dialog'), button=dialog.querySelector('[aria-controls="album-history"]'),previous=dialog.scrollTop;
  button.click();
  return {current:dialog.querySelector('[aria-current="location"]')?.dataset.section,stillMoving:Math.abs(dialog.scrollTop-previous)<2};
 });
 assert(smooth.current==='album-history'&&smooth.stillMoving,'Smooth scroll keeps requested rail selection');
 await page.waitForFunction(()=>Math.abs(document.querySelector('#album-history').getBoundingClientRect().top-document.querySelector('.detail-chrome').getBoundingClientRect().bottom-10)<6,null,{polling:35});
 const track=dialog.locator('#album-tracks');
 const hasMotion=await track.evaluate(el=>{
  const button=[...el.querySelectorAll('.track-side-tabs button')].find(btn=>btn.textContent==='B');
  button.focus({preventScroll:true});button.click();
  return document.activeElement===button;
 });
 assert(hasMotion,'Track side focus is retained');
 await page.waitForFunction(()=>document.querySelector('.track-stage[data-turning]'),null,{polling:20});
 const reversal=await track.evaluate(el=>{
  const stage=el.querySelector('[data-turning]'),effect=stage?.getAnimations()[0];
  if(!effect)return false;
  const [start,end]=effect.effect.getKeyframes().map(key=>parseFloat(key.height));
  effect.currentTime=effect.effect.getTiming().duration/2;
  const height=stage.offsetHeight;
  el.querySelector('.track-side-tabs button:nth-child(2)').click();
  return start>end&&height<start&&height>end;
 });
 assert(reversal,'Track list height actually eases; rapid switching works');
 await page.waitForFunction(()=>!document.querySelector('.track-stage[data-turning]'),null,{polling:35});
 const after=await track.evaluate(el=>({button:el.querySelector('button[aria-pressed=true]')?.textContent,
  rows:[...el.querySelectorAll('.tracklist li:not([hidden]) .track-position')].map(e=>e.textContent),ghosts:el.querySelectorAll('.track-remnant').length}));
 assert(after.button==='A'&&after.rows.every(row=>row.startsWith('A'))&&after.ghosts===0,'A rows win, with no remaining outgoing layers');
 await page.emulateMedia({reducedMotion:'reduce'});
 await dialog.locator('.track-side-tabs button').first().evaluate(el=>el.click());
 await page.waitForFunction(()=>document.querySelector('.track-side-tabs button[aria-pressed=true]')?.textContent==='Усі',null,{polling:35});
 assert(await track.locator('.track-stage[data-turning]').count()===0,'Reduced motion skips track animation');
 await dialog.locator('.track-side-tabs button').nth(2).evaluate(el=>el.click());
 await page.waitForFunction(()=>document.querySelector('.track-side-tabs button[aria-pressed=true]')?.textContent==='B',null,{polling:35});
 await page.waitForFunction(()=>document.querySelector('.turntable').dataset.side==='B');
 console.log('PASS: sleeve reading order, rail stops and stable highlight, physical track side transition and synced player controls.');
};
