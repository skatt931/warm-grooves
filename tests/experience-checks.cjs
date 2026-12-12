async page => {
 const assert=(v,m)=>{if(!v)throw Error(m);};
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='warning')errors.push(m.text());});
 const catalogue=await (await page.request.get('http://127.0.0.1:5173/collection.json')).json();
 await page.addInitScript(()=>{
  localStorage.setItem('vinyl-language','en');
  localStorage.setItem('vinyl-motion','on');
 });
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto('http://127.0.0.1:5173/');
 await page.setViewportSize({width:1440,height:1000});
 // Pick original catalogue order explicitly to exercise the I Robot → Yeni Bir Gün handoff.
 await page.locator('.search-toggle').click();
 await page.locator('#sort').selectOption('collection');
 await page.locator('.search-toggle').click();
 await page.locator('.front-sleeve').waitFor();
 const moves=catalogue.findIndex(record=>record.id===773190);
 await page.locator('.arrows [data-action=next]').evaluate((node,moves)=>{for(let i=0;i<moves;i++)node.click();},moves);

 await page.getByRole('heading',{name:'I Robot',exact:true}).waitFor();
 await page.waitForFunction(()=>document.documentElement.dataset.lighting==='/covers/19.jpg');
 const firstLight=await page.locator('html').evaluate(el=>el.style.getPropertyValue('--album-light'));
 await page.locator('.main-record').evaluate(el=>Promise.all(el.getAnimations().map(a=>a.finished)));
 const rect=await page.locator('.front-sleeve').boundingBox();
 await page.mouse.move(rect.x+rect.width*.7,rect.y+rect.height*.55);await page.mouse.down();
 await page.mouse.move(rect.x+rect.width*.7-100,rect.y+rect.height*.55,{steps:10});
 assert(await page.locator('.record-stage').evaluate(el=>el.classList.contains('dragging')),'Live crate drag');
 assert(await page.locator('.main-record').evaluate(el=>el.style.translate!=='') ,'Sleeve follows drag');
 await page.mouse.up();
 await page.getByRole('heading',{name:'Yeni Bir Gün',exact:true}).waitFor();
 assert(!await page.locator('#detail-dialog').isVisible(),'Drag does not open record');
 await page.waitForFunction(()=>document.documentElement.dataset.lighting==='/covers/20.jpg');
 assert(await page.locator('html').evaluate(el=>el.style.getPropertyValue('--album-light'))!==firstLight,'Album-specific light');
 await page.locator('#record-area .front-sleeve').focus();await page.keyboard.press('ArrowLeft');await page.getByRole('heading',{name:'I Robot',exact:true}).waitFor();
 await page.locator('.front-sleeve').click();
 assert(await page.locator('.transfer-layer').isVisible(),'Continuous transfer exists');
 await page.screenshot({path:'output/playwright/sleeve-transfer.png'});
 await page.locator('.transfer-layer').waitFor({state:'detached'});
 const deck=page.locator('.turntable');
 assert(await deck.getAttribute('data-side')==='A','Initial side');
 assert(!await page.locator('.detail-visual').innerText().then(s=>/Pause rotation|Side A|All tracks|Flip record|listening ritual/i.test(s)),'No separate text console');
 const sleeve=page.locator('.unpacking-sleeve');
 assert((await sleeve.boundingBox()).width>(await deck.boundingBox()).width*.42,'Large release sleeve');
 await sleeve.click();
 await page.locator('#photo-dialog[open]:not([data-lifting])').waitFor();
 await page.keyboard.press('Escape');
 await page.locator('#photo-dialog').waitFor({state:'hidden'});
 const vinyl=await page.locator('.playing-disc').boundingBox();
 const x=vinyl.x+vinyl.width/2,y=vinyl.y+vinyl.height/2;
 await page.mouse.click(x,y);
 assert(await deck.evaluate(el=>el.classList.contains('paused')),'Tap record to stop');
 await page.mouse.click(x,y);
 assert(await deck.evaluate(el=>!el.classList.contains('paused')),'Tap record to resume');
 await page.mouse.move(x,y);
 await page.mouse.down();
 await page.mouse.move(x-100,y,{steps:6});
 await page.mouse.up();
 await page.waitForFunction(()=>document.querySelector('.turntable').dataset.side==='B');
 assert(await page.locator('.tracklist li:visible').count()===5,'Side B tracks');
 await page.locator('.track-side-tabs button').first().evaluate(button=>button.click());
 assert(await page.locator('.tracklist li:visible').count()===10,'All tracks restored');
 const arm=page.getByRole('slider',{name:'Tonearm position'});await arm.focus();await page.keyboard.press('Home');
 assert(await page.locator('.turntable').evaluate(el=>el.classList.contains('paused')),'Park tonearm pauses');
 await page.keyboard.press('End');assert(!await page.locator('.turntable').evaluate(el=>el.classList.contains('paused'))&&await arm.getAttribute('aria-valuenow')==='35','End moves to the slider maximum and resumes');
 await page.keyboard.press('ArrowDown');assert(await arm.getAttribute('aria-valuenow')==='32','Down moves the tonearm back');
 await page.keyboard.press('ArrowUp');assert(await arm.getAttribute('aria-valuenow')==='35','Up moves the tonearm forward');
 await arm.evaluate(el=>el.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'}));
 const armBox=await arm.boundingBox();await page.mouse.move(armBox.x+armBox.width/2,armBox.y+armBox.height/2);await page.mouse.down();await page.mouse.move(armBox.x+armBox.width/2+105,armBox.y+armBox.height/2,{steps:8});await page.mouse.up();assert(Number(await arm.getAttribute('aria-valuenow'))<8,'Physical tonearm drag parks arm');await arm.focus();await page.keyboard.press('End');
 const disc=page.getByRole('button',{name:'Hold to slow the record'});await disc.focus();await page.keyboard.down('Space');
 await page.waitForFunction(()=>document.querySelector('.playing-disc').getAnimations().some(a=>a.animationName==='spin'&&a.playbackRate<.2));
 await page.keyboard.up('Space');await page.waitForFunction(()=>document.querySelector('.playing-disc').getAnimations().some(a=>a.animationName==='spin'&&a.playbackRate>.95));
 await page.screenshot({path:'output/playwright/interactive-turntable.png'});
 await page.locator('#detail-dialog').evaluate(el=>{el.scrollTop=0;});
 await page.keyboard.press('Escape');
 await page.locator('.transfer-layer').waitFor({state:'visible'});await page.locator('#detail-dialog').waitFor({state:'hidden'});
 await page.setViewportSize({width:390,height:844});await page.locator('.front-sleeve').click();
 await page.locator('.transfer-layer').waitFor({state:'detached'});
 assert(await page.locator('#detail-dialog').evaluate(el=>el.scrollWidth<=el.clientWidth),'Mobile turntable fits');
 await page.locator('.artist-archive').scrollIntoViewIfNeeded();
 await page.screenshot({path:'output/playwright/contact-sheet-mobile.png'});
 await page.locator('.artist-archive button').first().click();
 await page.waitForFunction(()=>document.querySelector('#photo-dialog[open]:not([data-lifting])'));
 assert(await page.locator('#photo-dialog').isVisible(),'Contact print lifts to viewer');
 await page.keyboard.press('Escape');await page.locator('#photo-dialog').waitFor({state:'hidden'});await page.keyboard.press('Escape');await page.locator('#detail-dialog').waitFor({state:'hidden'});
 await page.emulateMedia({reducedMotion:'reduce'});await page.locator('.front-sleeve').click();
 assert(await page.locator('.transfer-layer').count()===0,'Reduced motion skips transfer');
 assert(errors.length===0,'Runtime errors: '+errors.join(';'));
 await page.keyboard.press('Escape');await page.emulateMedia({reducedMotion:'no-preference'});
 await page.locator('.front-sleeve').click();await page.keyboard.press('Escape');await page.goto('http://127.0.0.1:5173/#record-12112689');await page.locator('#detail-title').waitFor();await page.locator('.transfer-layer').waitFor({state:'detached'});assert(await page.locator('#detail-dialog').isVisible(),'Interrupted close preserves new release');assert(await page.locator('#detail-title').textContent()==='Yeni Bir Gün','New release after interrupted transition');await page.keyboard.press('Escape');await page.locator('#detail-dialog').waitFor({state:'hidden'});
 // The deck accepts both 12-inch LPs and 7-inch singles, with separate
 // rotational speeds and cue positions. The button on the deck coasts to a stop.
 for(const [id,diameter,seconds,cue] of [[773190,300,1.8,25],[6473649,178,4/3,36]]){
  await page.goto('http://127.0.0.1:5173/#record-'+id);
  await page.locator('.playing-disc').waitFor();
  const geometry=await page.locator('.turntable').evaluate(deck=>{
   const vinyl=deck.querySelector('.playing-disc');
   return [vinyl.offsetWidth/deck.offsetWidth,parseFloat(getComputedStyle(vinyl).animationDuration)];
  });
  assert(Math.abs(geometry[0]-diameter/460)<.01,'Platter scale for '+id);
  assert(Math.abs(geometry[1]-seconds)<.001,'Rotation period for '+id);
  assert(Number(await arm.getAttribute('aria-valuenow'))===cue,'Cue position for '+id);
  for(const rate of [0,1]){
   await page.locator('.motor').click();
   await page.waitForFunction(rate=>document.querySelector('.playing-disc').getAnimations().some(a=>a.animationName==='spin'&&a.playbackRate===rate),rate);
   assert(await page.locator('[data-action=rotation]').getAttribute('aria-pressed')===String(!!rate),'Motor sync');
  }
 }
 console.log('PASS: drag/inertia, adaptive light, forward/reverse transfer, sides/tracks, tonearm, braking, contact sheet, reduced motion and mobile.');
}
