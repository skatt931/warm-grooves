async page=>{
 const assert=(ok,message)=>{if(!ok)throw Error(message);};
 await page.addInitScript(()=>localStorage.setItem('vinyl-language','en'));
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.setViewportSize({width:375,height:812});
 const base='http://127.0.0.1:4173/#record-';
 await page.goto(base+5041027);
 await page.locator('[data-section=album-history]').click();
 const body=page.locator('.printed-history-body');
 for(const term of ['Miloš Pokora','Fantasia','Berlin']){
  assert((await body.innerText()).includes(term),'Missing sleeve detail '+term);
 }
 const session=page.locator('.release-credits .session-print');
 await page.locator('.release-credits summary').click();
 for(const term of ['Raymond Few','BWV 582'])assert((await session.innerText()).includes(term),'Missing session detail '+term);
 await body.locator('[data-read-lang=cs]').click();
 assert((await session.innerText()).includes('BWV 582')&&await body.getAttribute('lang')==='cs','Czech program and text');
 await body.locator('[data-read-lang=uk]').click();
 assert((await session.innerText()).includes('Заграднік'),'Ukrainian session credits');
 for(const term of ['Фантазі','Берлін']){
  assert((await body.innerText()).includes(term),'Missing Ukrainian translation '+term);
 }
 await body.locator('[data-booklet-photo="1"]').click();
 const image=page.locator('#photo-dialog .gallery-stage img');
 await image.evaluate(img=>img.decode());
 assert((await image.getAttribute('src')).includes('5041027-2.jpg'),'Opens the printed back');
 for(const [width,height] of [[375,812],[812,375],[320,640],[430,932]]){
  await page.setViewportSize({width,height});
  const fit=await image.evaluate(img=>{
   const stage=img.closest('.gallery-stage'),dialog=stage.closest('dialog');
   const s=stage.getBoundingClientRect(),r=img.getBoundingClientRect();
   return !stage.classList.contains('is-zoomed')&&dialog.scrollWidth<=dialog.clientWidth+1&&
    r.width>120&&r.height>120&&r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight&&
    Math.abs(r.left+r.right-s.left-s.right)<2&&Math.abs(r.top+r.bottom-s.top-s.bottom)<2&&
    Math.abs(r.width-r.height*img.naturalWidth/img.naturalHeight)<2;
  });
  assert(fit,'Long title should leave the entire scan centred and fitted at '+width+'×'+height);
 }
 await page.keyboard.press('Escape');
 await page.goto(base+2916376);
 await page.locator('[data-section=album-history]').click();
 const fold=page.locator('.release-credits');
 await fold.locator('summary').click();
 assert((await fold.innerText()).includes('Gary Langan'),'Credits belong to this pressing');
 await body.locator('[data-read-lang=uk]').click();
 assert(await fold.evaluate(el=>el.lang==='uk'&&el.open),'Open credits follow the reader language');
}
