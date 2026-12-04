async (page) => {
 const assert=(condition,message)=>{if(!condition)throw new Error(message);};
 await page.goto('http://127.0.0.1:4173/');
 await page.locator('.record-title h2').waitFor();
 await page.evaluate(()=>navigator.serviceWorker.ready);
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 const namedCache=async prefix=>page.evaluate(async prefix=>{
  const name=(await caches.keys()).find(n=>n.startsWith(prefix));
  if(!name)return [];
  return (await(await caches.open(name)).keys()).map(request=>{
   const url=new URL(request.url);
   return {path:url.pathname,versioned:url.searchParams.has('v')};
  });
 },prefix);
 const cached=await namedCache('warm-grooves-shell-');
 for(const file of ['collection','gallery','archive'])assert(cached.some(asset=>asset.path===`/${file}.json`&&asset.versioned),`${file} uses a versioned cache key`);
 assert(cached.some(asset=>asset.path==='/thumbs/gallery/943336-2.jpg'),'Pressing thumbnail is precached');
 assert(!cached.some(asset=>/^\/(?:gallery|archive)\//.test(asset.path)),'Full gallery and archive files are not precached');
 const decoded=async path=>page.evaluate(async path=>{
  const image=new Image();image.src=new URL(path,location.href);
  try{await image.decode();return [image.naturalWidth,image.naturalHeight];}
  catch{return null;}
 },path);
 const original='gallery/943336-2.jpg',unvisited='gallery/5581620-2.jpg';
 assert((await namedCache('warm-grooves-media-')).length===0,'No full images cached on first launch');
 assert((await decoded(original))?.[0]===600,'Full photo original is available online');
 assert((await namedCache('warm-grooves-media-')).some(x=>x.path===`/${original}`),'Full photo cached on demand');
 await page.context().setOffline(true);
 try{
  await page.reload();await page.locator('.record-title h2').waitFor();
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.getByRole('button',{name:'ENG',exact:true}).click();
  await page.getByRole('button',{name:'All records',exact:true}).click();
  assert(await page.locator('.grid-record').count()===68,'68 records offline');
  await page.locator('.grid-record[data-record="32903040"]').click();
  assert(await page.locator('.unpacking-sleeve img').evaluate(img=>img.complete&&img.naturalWidth>0),'Unvisited cover available offline');
  assert(await page.locator('.tracklist li').count()>0,'Unvisited tracks offline');
  assert(await page.locator('.story-note[data-section="genre"]').count()===1,'New listening notes are offline');
  assert((await decoded(original))?.[0]===600,'Previously viewed full photo remains available offline');
  assert(await decoded(unvisited)===null,'Never-viewed full photo was not silently downloaded');
  const preview=await decoded('thumbs/'+unvisited);
  assert(preview&&Math.max(...preview)<=220,'Compact preview of unvisited pressing is available offline');
  await page.screenshot({path:'output/playwright/offline-production.png'});
  await page.keyboard.press('Escape');await page.locator('#detail-dialog').waitFor({state:'hidden'});
  await page.getByRole('button',{name:'Back to the collection',exact:true}).click();
  await page.setViewportSize({width:390,height:844});
  const cdp=await page.context().newCDPSession(page);
  await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
  await page.locator('.record-stage').scrollIntoViewIfNeeded();
  const rect=await page.locator('.record-stage').boundingBox();
  const before=await page.locator('.record-title h2').textContent();
  const x=rect.x+rect.width*.7,y=rect.y+rect.height*.5;
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x-110,y}]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  assert(await page.locator('.record-title h2').textContent()!==before,'Touch swipe changes record');
  assert(!await page.locator('#detail-dialog').isVisible(),'Swipe does not accidentally open release');
  await page.emulateMedia({reducedMotion:'reduce'});
  const animation=await page.locator('.main-record').evaluate(el=>getComputedStyle(el).animationDuration);
  assert(parseFloat(animation)<=0.001,'Reduced motion honoured: '+animation);
  console.log('PASS: production service worker, offline covers/tracklists/thumbnails, on-demand originals, touch swipe and reduced motion. Shell assets: '+cached.length);
 }finally{await page.context().setOffline(false);}
}
