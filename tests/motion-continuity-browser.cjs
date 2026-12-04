async page=>{
 const assert=(ok,message)=>{if(!ok)throw Error(message);};
 await page.addInitScript(()=>{Math.random=()=>.31;localStorage.setItem('vinyl-motion','on');localStorage.setItem('vinyl-language','uk');});
 for(const width of [320,390,760,1024,1440]){
  await page.setViewportSize({width,height:844});
  await page.goto('http://127.0.0.1:4173/');
  await page.locator('.record-stage').waitFor();
  await page.evaluate(()=>document.fonts.ready);
  await page.locator('.front-sleeve img').evaluate(image=>image.decode());
  const motion=await page.evaluate(async()=>{
   const select=s=>document.querySelector(s),stage=select('.record-stage');
   const stageRecord=select('.main-record'),arrows=select('.arrows');
   const next=arrows.querySelector('[data-action=next]');
   const all=Number(select('.record-number span').textContent.match(/\d+/)[0]);
   // Start partway down the page: the original bug was most noticeable here.
   window.scrollTo({top:Math.max(0,arrows.getBoundingClientRect().bottom-innerHeight+75),behavior:'instant'});
   const y=()=>[window.scrollY,arrows.getBoundingClientRect().top,select('.record-caption').getBoundingClientRect().bottom,select('#from-my-shelf').getBoundingClientRect().top].map(n=>Math.round(n*10)/10);
   const getFrames=id=>document.getAnimations().find(a=>a.id===id)?.effect.getKeyframes().map(f=>f.translate);
   const before=y(), sample=async()=>{await new Promise(r=>requestAnimationFrame(r));return y();};
   next.click();
   const enter=getFrames('crate-entry'),exit=getFrames('crate-exit');
   const first=[y(),await sample(),await sample()];
   await new Promise(r=>setTimeout(r,275));
   first.push(y());
   const heights=new Set(),distinct=new Set(),positions=new Set();
   for(let i=0;i<all;i++){
    next.click();positions.add(JSON.stringify(y()));distinct.add(select('.front-sleeve').dataset.record);
    heights.add(select('.record-caption').offsetHeight);
   }
   return {before,first,enter,exit,heights:[...heights],positions:[...positions],all,distinct:distinct.size,
    stable:stage===select('.record-stage')&&stageRecord===select('.main-record')&&arrows===select('.arrows'),
    breathing:getComputedStyle(stage,'::before').animationName,lighting:getComputedStyle(document.documentElement).transitionProperty};
  });
  assert(motion.first.every(value=>JSON.stringify(value)===JSON.stringify(motion.before)),width+': mixed frame positions '+JSON.stringify(motion.first));
  assert(motion.heights.length===1&&motion.positions.length===1&&motion.stable,width+': record changes must not move the shelf or arrows '+JSON.stringify(motion));
  assert(motion.all===motion.distinct,width+': check the entire crate');
  const dy=frame=>parseFloat(frame?.split(' ')[1])||0;
  assert(parseFloat(motion.enter?.[0])===25&&motion.enter.every(frame=>dy(frame)===0),width+': entrance travels sideways only '+motion.enter);
  assert(motion.exit?.length>=2&&motion.exit.every(frame=>dy(frame)===0),width+': exit has no drop '+motion.exit);
  assert(motion.breathing==='none'&&motion.lighting==='none',width+': no continuous background animation');
 }
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.locator('.arrows [data-action=next]').click();
 assert(!await page.evaluate(()=>document.getAnimations().some(a=>a.id==='crate-entry'||a.id==='crate-exit')),'System reduced motion skips crate motion');
 console.log('PASS: all records at five sizes, scroll/caption/shelf geometry, horizontal motion, and reduced motion.');
}
