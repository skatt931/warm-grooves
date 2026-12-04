async page=>{
 const assert=(ok,message)=>{if(!ok)throw Error(message);};
 await page.addInitScript(()=>localStorage.setItem('vinyl-motion','on'));
 const base='http://127.0.0.1:4173/';
 for(const width of [320,390,760,1024,1440]){
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.setViewportSize({width,height:844});
  await page.goto(base);
  const stage=page.locator('.record-stage');
  await stage.waitFor();
  await stage.locator('.front-sleeve img').evaluate(image=>image.decode());
  const frames=await page.evaluate(()=>{
   const stage=document.querySelector('.record-stage'),cover=stage.querySelector('.front-sleeve'),disc=stage.querySelector('.main-record > .vinyl');
   const next=document.querySelector('.arrows [data-action=next]');
   const a=()=>document.querySelector('.arrows').getBoundingClientRect().top;
   const before=a(),stageBound=stage.getBoundingClientRect();const id=cover.dataset.record;
   next.click();
   const effects=document.getAnimations();
   const entry=effects.find(a=>a.id==='crate-entry'),vinyl=effects.find(a=>a.id==='crate-vinyl'),exit=effects.find(a=>a.id==='crate-exit');
   const fields={stageLeft:stageBound.left,stageRight:stageBound.right,overflow:getComputedStyle(stage).overflowX,
    ghostParts:stage.querySelectorAll('.departing-record > *').length,after:a(),before,id,advanced:id!==cover.dataset.record};
   if(!entry||!vinyl||!exit)return fields;
   const progress=[];
   for(const time of [0,150,300,550]){
    // Reproducible browser frames, neither animation nor its styles are mocked.
    for(const effect of [entry,vinyl,exit]){effect.pause();effect.currentTime=time;}
    const get=()=>Math.round(disc.getBoundingClientRect().right-cover.getBoundingClientRect().right);
    progress.push(get());
   }
   for(const effect of [entry,vinyl,exit])effect.finish();
   return {...fields,progress,documentWidth:document.documentElement.scrollWidth,
    removedButton:!document.querySelector('.put-on')};
  });
  assert(frames.removedButton&&frames.advanced,'Opening is on the physical sleeve; advance remains available at '+width);
  assert(frames.overflow==='visible',width+': crate must not clip at its inner gutters');
  if(width<=760)assert(Math.abs(frames.stageLeft)<2&&Math.abs(frames.stageRight-width)<2,'True edge-to-edge scene at '+width+' '+JSON.stringify(frames));
  assert(frames.ghostParts===2&&frames.progress[3]-frames.progress[0]>35&&frames.progress[3]-frames.progress[2]>8,width+': loose disc visibly emerges and keeps moving after the sleeve settles '+JSON.stringify(frames));
  assert(frames.before===frames.after&&frames.documentWidth<=width,width+': no layout jump or horizontal overflow '+JSON.stringify(frames));
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.locator('.arrows [data-action=prev]').click();
  assert(!await page.evaluate(()=>document.getAnimations().some(a=>['crate-entry','crate-exit','crate-vinyl'].includes(a.id))),'Reduced motion still disables the transition');
 }
 await page.setViewportSize({width:390,height:844});
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto(base);
 const cover=page.locator('.front-sleeve');
 await cover.waitFor();
 const cdp=await page.context().newCDPSession(page);
 const touch=(type,touchPoints=[])=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
 await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
 const box=await cover.boundingBox(),x=Math.round(box.x+box.width*.64),y=Math.round(box.y+box.height*.52);
 const old=await cover.getAttribute('data-record');
 await touch('touchStart',[{x,y,id:1}]);
 for(let i=1;i<=5;i++)await touch('touchMove',[{x:x-i*18,y,id:1}]);
 await touch('touchEnd');
 await page.waitForFunction(old=>document.querySelector('.front-sleeve')?.dataset.record!==old,old);
 assert(!await page.locator('#detail-dialog').isVisible(),'A real horizontal swipe changes the sleeve without opening it');
 await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:false});
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto(base);
 const focus=()=>page.evaluate(()=>{
  const el=document.activeElement;
  return {input:document.documentElement.dataset.input,outline:getComputedStyle(el).outlineStyle,active:el.className};
 });
 await page.locator('.front-sleeve').click();
 await page.locator('#detail-dialog[open]').waitFor();
 let state=await focus();
 assert(state.input==='pointer'&&state.outline==='none','Pointer dialog open does not draw an outline '+JSON.stringify(state));
 await page.keyboard.press('Tab');
 state=await focus();
 assert(state.input==='keyboard'&&state.outline!=='none','Keyboard focus remains visible '+JSON.stringify(state));
 await page.locator('[data-action=collection-home]').click();
 await page.locator('#detail-dialog').waitFor({state:'hidden'});
 state=await focus();
 assert(state.input==='pointer'&&state.outline==='none','Pointer return to collection does not draw an outline');
 await page.locator('.footer-about').click();
 await page.locator('#about-dialog[open]').waitFor();
 state=await focus();assert(state.outline==='none','About shares the pointer focus rule');
 console.log('PASS: full-bleed mobile crate, real disc movement and stable geometry at five widths, keyboard-only focus.');
}
