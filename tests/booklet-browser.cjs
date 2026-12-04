async page => {
 const assert=(ok,message)=>{if(!ok)throw Error(message);};
 await page.addInitScript(()=>localStorage.setItem('vinyl-language',new URLSearchParams(location.search).has('en')?'en':'uk'));
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.setViewportSize({width:390,height:844});
 await page.goto('http://127.0.0.1:4173/#record-773190');
 const booklet=page.locator('#album-booklet');
 await booklet.locator('summary').waitFor();
 assert(await booklet.getAttribute('open')===null,'Insert opens folded');
 await booklet.locator('summary').focus();
 await page.keyboard.press('Enter');
 assert(await booklet.locator('a').first().isVisible(),'Keyboard unfolds the insert');
 assert(await booklet.getByText('Голос машини').isVisible(),'Ukrainian copy');
 assert(await page.locator('#detail-dialog').evaluate(el=>el.scrollWidth<=el.clientWidth),'No horizontal overflow');
 const photo=page.locator('.gallery-image img');
 await photo.scrollIntoViewIfNeeded();
 await page.waitForFunction(()=>document.querySelector('.gallery-image img')?.naturalWidth>0);
 assert(await page.locator('.gallery-thumbnails button').count()>=7,'Pressing gallery remains intact');
 await page.keyboard.press('Escape');
 await page.locator('#detail-dialog').waitFor({state:'hidden'});
 await page.goto('http://127.0.0.1:4173/#record-12112689');
 await page.getByRole('heading',{name:'Yeni Bir Gün',exact:true}).waitFor();
 assert(await page.locator('#album-booklet[data-booklet-source="editorial"]').count()===1,'Unverified releases keep the editorial fallback');
 await page.setViewportSize({width:1440,height:1000});
 await page.goto('http://127.0.0.1:4173/?en#record-773190');
 await booklet.locator('summary').click();
 assert(await booklet.getByText('The voice of the machine').isVisible(),'English copy');
 assert(await booklet.locator('a').first().isVisible(),'Mouse unfolds the insert');
 const id=1880076;
 for(const lang of ['uk','en']){
  await page.setViewportSize(lang==='uk'?{width:390,height:844}:{width:1440,height:940});
  await page.goto('http://127.0.0.1:4173/'+(lang==='en'?'?en':'?uk')+'#record-'+id);
  await booklet.locator('summary').click();
  assert(await booklet.getAttribute('data-booklet-source')==='pressing','This pressing shows printed notes');
  assert((await booklet.locator('.printed-copy small').textContent()).includes(lang==='uk'?'чеська':'Czech'),'Verified Czech printed note is localized');
  const scan=booklet.locator('[data-booklet-photo]');
  assert(await scan.getAttribute('data-booklet-photo')==='1','Printed note opens its exact gallery image');
  await scan.click();
  const viewer=page.locator('#photo-dialog[open]');
  await viewer.waitFor();
  assert((await viewer.locator('.full-photo img').getAttribute('src')).endsWith('/gallery/1880076-2.jpg'),'Original matching scan is open');
  await page.keyboard.press('Escape');
  await page.locator('#photo-dialog').waitFor({state:'hidden'});
  assert(await scan.evaluate(node=>document.activeElement===node),'Closing returns to the original-scan button');
 }
 console.log('PASS: sleeve booklet on mobile and desktop, bilingual printed notes, original scan and editorial fallback.');
}
