async page=>{
 await page.addInitScript(()=>{
  localStorage.setItem('vinyl-motion','on');
  Object.defineProperty(Animation.prototype,'finished',{get(){return new Promise(()=>{});},configurable:true});
 });
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.setViewportSize({width:1440,height:940});
 await page.goto('http://127.0.0.1:4173/',{waitUntil:'domcontentloaded'});
 await page.locator('.front-sleeve').click();
 const detail=page.locator('#detail-dialog');
 await detail.waitFor();
 await page.locator('.transfer-layer').waitFor();
 await page.keyboard.press('Escape');
 await detail.waitFor({state:'hidden',timeout:1700});
 await page.locator('.transfer-layer').waitFor({state:'detached',timeout:1700});
 if(!await page.locator('.front-sleeve').isVisible())throw Error('Crate not usable after prompt close');
 console.log('PASS: a suspended animation cannot leave a card overlay or delay closing.');
}
