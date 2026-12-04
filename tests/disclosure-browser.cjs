async (page,base='http://127.0.0.1:4173') => {
 const assert=(value,message)=>{if(!value)throw Error(message);};
 const detail='#detail-dialog';
 const waitSettled=()=>page.waitForFunction(()=>!document.querySelector('#detail-dialog [data-folding]'),null,{polling:35});
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.setViewportSize({width:390,height:844});
 await page.addInitScript(()=>localStorage.setItem('vinyl-language','uk'));
 await page.goto(base+'/#record-773190');
 const record=page.locator(detail);
 for(const selector of ['.album-booklet','.story-note','.edition-facts']){
  const disclosure=record.locator(selector).first(),summary=disclosure.locator('summary');
  await summary.waitFor();
  await summary.evaluate(el=>el.focus({preventScroll:true}));
  const closed=await disclosure.evaluate(el=>el.offsetHeight);
  await page.keyboard.press('Enter');
  await waitSettled();
  assert(await disclosure.evaluate((el,size)=>el.open&&el.offsetHeight>size+5,closed),'Keyboard opens '+selector);
  assert(await summary.evaluate(el=>el===document.activeElement),'Summary retains keyboard focus');
  const reversal=await disclosure.evaluate((el,size)=>{
   const summary=el.querySelector('summary'),expanded=el.offsetHeight;
   summary.click();
   const effect=el.getAnimations()[0];
   if(!effect)return false;
   effect.currentTime=effect.effect.getTiming().duration/2;
   const during=el.open&&el.hasAttribute('data-folding')&&el.offsetHeight>size&&el.offsetHeight<expanded;
   summary.click();summary.click();
   return during&&el.open&&el.hasAttribute('data-folding');
  },closed);
  assert(reversal,'Closing animates and accepts rapid reversal '+selector);
  await waitSettled();
  assert(await disclosure.evaluate((el,size)=>!el.open&&el.offsetHeight===size&&!el.querySelector('[inert]'),closed),'Rapid reversal settles closed '+selector);
 }
 const booklet=record.locator('.album-booklet');
 await booklet.locator('summary').evaluate(el=>el.click());
 await page.emulateMedia({reducedMotion:'reduce'});
 await waitSettled();
 const none=await booklet.evaluate(el=>{el.querySelector('summary').click();return !el.open&&!el.hasAttribute('data-folding');});
 assert(none,'Reduced motion preserves native immediate state');
 await page.emulateMedia({reducedMotion:'no-preference'});
 await booklet.locator('summary').evaluate(el=>el.click());
 await page.keyboard.press('Escape');
 await record.waitFor({state:'hidden'});
 await page.evaluate(()=>location.hash='#record-773190');
 if(!(await record.isVisible()))await page.goto(base+'/?r=2#record-773190');
 await record.waitFor({state:'visible'});
 await booklet.locator('summary').evaluate(el=>el.click());
 await waitSettled();
 assert(await booklet.evaluate(el=>el.open),'Disclosure still works after closing and reopening release');
 for(const width of [390,1280]){
  await page.setViewportSize({width,height:844});
  const rail=record.locator('.detail-chrome');
  const dimensions=await rail.evaluate(el=>{
   const dialog=el.closest('dialog');
   dialog.scrollTop+=dialog.querySelector('.gallery-image').getBoundingClientRect().top-dialog.getBoundingClientRect().top+34;
   return {height:el.offsetHeight,buttons:[...el.querySelectorAll('button')].map(btn=>[btn.offsetWidth,btn.offsetHeight]),filter:getComputedStyle(el).backdropFilter};
  });
  assert(dimensions.buttons.every(([w,h])=>w>=44&&h>=44),'44px touch targets at '+width);
  assert(dimensions.filter.includes('blur'),'Frosted rail at '+width);
  assert(dimensions.height<=(width===390?88:55),'Compact rail at '+width);
  await page.screenshot({path:'/tmp/wg-disclosure-rail-'+width+'.png'});
 }
 console.log('PASS: native keyboard and reduced-motion behavior, reversible release folds, reopen lifecycle, and compact touch-friendly rail.');
};
