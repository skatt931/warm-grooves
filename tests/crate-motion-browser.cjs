async page=>{
 const assert=(ok,message)=>{if(!ok)throw Error(message);};
 await page.addInitScript(()=>{Math.random=()=>.31;localStorage.setItem('vinyl-motion','on');});
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.setViewportSize({width:390,height:844});
 await page.goto('http://127.0.0.1:4173/');
 const stage=page.locator('.record-stage');
 await stage.waitFor();
 const cost=await stage.evaluate(async stage=>{
  let geometry=0,paintWrites=0,transformWrites=0;
  const rect=Element.prototype.getBoundingClientRect,set=CSSStyleDeclaration.prototype.setProperty;
  const box=rect.call(stage);
  Element.prototype.getBoundingClientRect=function(...args){if(this===stage)geometry++;return rect.apply(this,args);};
  CSSStyleDeclaration.prototype.setProperty=function(name,...args){
   if(name==='--light-x')paintWrites++;
   if(name==='--tilt-x'||name==='--tilt-y')transformWrites++;
   return set.call(this,name,...args);
  };
  try{
   for(let i=0;i<60;i++)stage.dispatchEvent(new PointerEvent('pointermove',{pointerType:'mouse',pointerId:1,isPrimary:true,clientX:box.left+10+i*2,clientY:box.top+70}));
   await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
   return {geometry,paintWrites,transformWrites};
  }finally{Element.prototype.getBoundingClientRect=rect;CSSStyleDeclaration.prototype.setProperty=set;}
 });
 assert(cost.geometry===1&&cost.paintWrites===0&&cost.transformWrites===2,'Raw mouse burst must cause one layout read/two tilt writes and no gradient repaint: '+JSON.stringify(cost));
 const burst=await page.evaluate(async()=>{
  const number=()=>Number(document.querySelector('.record-number').firstChild.nodeValue);
  const old=number(),count=Number(document.querySelector('.record-number span').textContent.match(/\d+/)[0]);
  const button=document.querySelector('.arrows [data-action="next"]');
  let peak=0;
  for(let i=0;i<8;i++){
   button.click();peak=Math.max(peak,document.querySelectorAll('.departing-record').length);
   await new Promise(resolve=>setTimeout(resolve,22));
  }
  return {old,count,actual:number(),peak};
 });
 assert(burst.actual===((burst.old-1+8)%burst.count)+1,'Rapid actions may not drop any advances');
 assert(burst.peak<=1,'Only one departing cover can exist at once');
 await page.locator('.departing-record').waitFor({state:'detached'});
 const cdp=await page.context().newCDPSession(page);
 await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
 const tap=await stage.evaluate(stage=>{
  const rear=stage.querySelector('.back-one'),rect=rear.getBoundingClientRect();
  for(let y=Math.max(0,rect.top+2);y<Math.min(innerHeight,rect.bottom-2);y+=5)
   for(let x=Math.min(innerWidth-2,rect.right-2);x>Math.max(0,rect.left+2);x-=5)
    if(document.elementFromPoint(x,y)?.closest('.back-sleeve')===rear)return {x,y};
 });
 assert(tap,'Find a visible edge of the rear sleeve');
 const active=await page.locator('.record-number').evaluate(el=>Number(el.firstChild.nodeValue));
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[tap]});
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 await page.waitForFunction(({active,count})=>Number(document.querySelector('.record-number').firstChild.nodeValue)===active%count+1,{active,count:burst.count});
 await page.waitForTimeout(100);
 assert(await page.locator('.record-number').evaluate(el=>Number(el.firstChild.nodeValue))===active%burst.count+1,'A real rear-sleeve touch advances exactly once');
 await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:false});
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.locator('.arrows [data-action="next"]').click();
 assert(await page.locator('.departing-record').count()===0,'Reduced motion skips departure');
 console.log('PASS: pointer burst coalescing, stable rapid navigation, bounded departure and reduced motion.');
}
