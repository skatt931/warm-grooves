async page=>{
 const assert=(ok,message)=>{if(!ok)throw Error(message);};
 await page.addInitScript(()=>localStorage.setItem('vinyl-language','uk'));
 for(const width of [320,390,430,1440]){
  await page.setViewportSize({width,height:844});
  await page.goto('http://127.0.0.1:4173/');
  await page.locator('.cinema-card').first().waitFor();
  const actual=await page.evaluate(()=>{
   const style=s=>getComputedStyle(document.querySelector(s));
   const lum=rgb=>{const [r,g,b]=rgb.match(/[\d.]+/g).slice(0,3).map(n=>Number(n)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b;};
   const contrast=(a,b)=>{const [x,y]=[lum(a),lum(b)].sort((m,n)=>n-m);return (x+.05)/(y+.05);};
   return {
    readerFont:style('.cinema-shelf h2').fontFamily, titleFont:style('.record-title h2').fontFamily,
    shelfBg:style('.cinema-shelf').backgroundColor, shelfImage:style('.cinema-shelf').backgroundImage,
    cardBg:style('.cinema-card').backgroundColor, cardBorder:style('.cinema-card').borderTopWidth,
    moodBorder:style('.mood-toggle').borderTopWidth, moodHeight:document.querySelector('.mood-toggle').getBoundingClientRect().height,
    contr:['.cinema-shelf h2','.cinema-shelf header p','.cinema-card strong','.cinema-artist','.cinema-note'].map(s=>contrast(style(s).color,'rgb(65, 53, 42)')),
    oldMode:!!document.querySelector('[data-action="room"], .room-exit'),
    overflow:document.documentElement.scrollWidth>innerWidth
   };
  });
  assert(actual.readerFont===actual.titleFont,'Use the same typeface');
  assert(actual.shelfBg==='rgba(0, 0, 0, 0)'&&actual.shelfImage==='none','The shelf shares the site background');
  assert(actual.cardBg==='rgba(0, 0, 0, 0)'&&actual.cardBorder==='0px','No boxed cards');
  assert(actual.contr.every(n=>n>=4.5),'Text contrast on warm dark surface: '+actual.contr.map(n=>n.toFixed(2)));
  assert(actual.moodBorder==='0px'&&actual.moodHeight>=44,'Borderless mood control with a full touch target');
  assert(!actual.oldMode,'No room control');
  assert(!actual.overflow,'No horizontal overflow at '+width);
 }
 await page.locator('.mood-toggle').click();
 assert(await page.locator('#filter-panel').isHidden(),'Mood grouping does not auto-open filters');
 assert(await page.locator('#sort').inputValue()==='mood','Mood grouping still works');
 console.log('PASS: shelf contrast, type, borderless controls, mood behavior and 320/390/430/1440 layouts.');
}
