async page=>{
 const assert=(ok,message)=>{if(!ok)throw Error(message);};
 await page.addInitScript(()=>{localStorage.setItem('vinyl-language','uk');localStorage.setItem('vinyl-motion','on');});
 const base='http://127.0.0.1:4173/';
 for(const width of [390,1280]){
  await page.setViewportSize({width,height:844});
  await page.goto(base+'?vw='+width+'#record-13980605');
  const detail=page.locator('#detail-dialog');
  await detail.locator('[data-section=album-history]').click();
  const printed=detail.locator('.printed-history');
  const body=printed.locator('.printed-history-body');
  const original=await body.innerText();
  await body.locator('[data-read-lang=cs]').click();
  assert(await body.isVisible()&&await body.getAttribute('lang')==='cs','Original is available inline');
  await body.locator('[data-read-lang=uk]').click();
  assert(await body.innerText()===original,'Restores the same article');
  await detail.locator('[data-section=album-photos]').click();
  const archive=detail.locator('.artist-archive');
  const berlin=archive.getByRole('button',{name:/Берлін-Шенефельд після прильоту з Праги/});
  await berlin.scrollIntoViewIfNeeded();
  await berlin.locator('img').evaluate(img=>img.decode());
  assert((await berlin.locator('img').getAttribute('src')).includes('armstrong-after-prague-1965'),'Archive shows the photograph, not just a source link');
  assert((await archive.locator('a').getAttribute('href')).includes('to-remember-your-visit-in-prague'),'Exact event images stay in the museum gallery');
  await berlin.click();
  const full=page.locator('#photo-dialog[open]');
  await full.locator('.gallery-stage .photo-plane img').evaluate(img=>img.decode());
  assert(await full.getByText('CC BY-SA 3.0 de',{exact:true}).isVisible(),'Credits and license remain visible in the viewer');
  assert(await full.getByText(/не концерт у «Люцерні»/).isVisible(),'Adjacent tour date is not mistaken for Prague stage photography');
  await page.keyboard.press('Escape');
  await page.waitForFunction(()=>document.activeElement?.textContent?.includes('Берлін-Шенефельд після прильоту з Праги'));
  assert(await detail.evaluate(el=>el.scrollWidth<=el.clientWidth),'Archive fits at '+width);
 }
 await page.goto(base+'?morozov=1#record-2397207');
 const portrait=page.locator('.artist-archive').getByRole('button',{name:/Віктор Морозов на презентації/});
 await portrait.scrollIntoViewIfNeeded();
 await portrait.locator('img').evaluate(img=>img.decode());
 assert(await portrait.isVisible(),'The newly populated archive shows a licensed Ukrainian artist photograph');
 console.log('PASS: inline sleeve translations, real new archive images, Ukrainian provenance and licenses, two screen sizes.');
}
