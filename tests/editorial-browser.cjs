async page=>{
 const assert=(ok,message)=>{if(!ok)throw Error(message);};
 await page.addInitScript(()=>localStorage.setItem('vinyl-language','uk'));
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.setViewportSize({width:390,height:844});
 const cases=[
  [773190,'Голос машини','studio-audio',2],
  [5581620,'Свінг у дорозі','archive',1],
  [943336,'Почни зі звороту','studio-audio',1],
  [26595347,'Один риф, два відчуття','live-video',0],
  [13980605,'З Праги у власний архів','archive',1]
 ];
 for(const [id,title,kind,index] of cases){
  await page.goto('http://127.0.0.1:4173/#record-'+id);
  const detail=page.locator('#detail-dialog');
  await detail.locator('#detail-title').waitFor();
  const booklet=detail.locator('#album-booklet');
  await booklet.locator('summary').click();
  assert(await booklet.getByText(title,{exact:true}).isVisible(),'Localized title: '+id);
  const trigger=booklet.locator('[data-editorial-media]');
  assert(await trigger.count()===1,'One main media action: '+id);
  assert(await trigger.getAttribute('data-editorial-media')===kind,'Media type: '+id);
  assert((await trigger.getAttribute('href')).startsWith('https://'),'Verified link: '+id);
  assert(await booklet.locator('iframe,audio,video').count()===0,'No embed or autoplay: '+id);
  const art=booklet.locator('figure img');
  assert(await art.count()===1,'Local pressing figure exists: '+id);
  if(index>0){
   const file=id+'-'+(index+1)+'.';
   assert((await art.getAttribute('src')).includes(file),'Booklet uses the exact scan: '+id);
   const button=booklet.locator('[data-booklet-photo]');
   await button.click();
   const viewer=page.locator('#photo-dialog');
   await viewer.waitFor();
   assert((await viewer.locator('.gallery-stage img').getAttribute('src')).includes(file),'Booklet opens its exact frame: '+id);
   await page.keyboard.press('Escape');
   await viewer.waitFor({state:'hidden'});
   assert(await button.evaluate(el=>document.activeElement===el),'Focus returns to the booklet image: '+id);
  }
  assert(await detail.evaluate(el=>el.scrollWidth<=el.clientWidth),'No mobile overflow: '+id);
  assert(await detail.locator('a[href*="youtube.com/results"],a[href*="Special:MediaSearch"]').count()===0,'Remove legacy search links: '+id);
 }
 console.log('PASS: five localized dossiers, direct contextual resources, precise Glenn Miller backing scans and mobile layout.');
}
