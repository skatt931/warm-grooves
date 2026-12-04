async page=>{
 await page.addInitScript(()=>localStorage.setItem('vinyl-language','uk'));
 await page.emulateMedia({reducedMotion:'reduce'});
 const assert=(ok,message)=>{if(!ok)throw Error(message);};
 for(const width of [320,390,1440]){
  await page.setViewportSize({width,height:width===1440?1000:844});
  await page.goto('http://127.0.0.1:4173/?shelf=last-tram#from-my-shelf');
  await page.getByRole('heading',{name:'Після останнього трамвая'}).waitFor();
  const home=page.getByRole('link',{name:'Warm Grooves · До колекції'});
  await home.click();await page.waitForFunction(()=>window.scrollY===0&&!location.hash&&!location.search);
  assert(await page.locator('.front-sleeve').isVisible(),'Brand returns to collection');
  assert(await home.locator('svg').count()===1,'Branded vector');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Home fits '+width);
  await page.goto('http://127.0.0.1:4173/#record-1880076');
  const dialog=page.locator('#detail-dialog');
  await dialog.locator('#detail-title').waitFor();
  const info=await dialog.evaluate(el=>{
   const style=s=>getComputedStyle(el.querySelector(s));
   return {chrome:!!el.querySelector('.detail-chrome .detail-top + .insert-nav'),
    nav:style('.insert-nav').backgroundColor,navBorder:style('.insert-nav').borderBottomWidth,
    surface:['#album-history','#album-photos','#album-tracks'].map(s=>[style(s).backgroundImage,style(s).borderTopWidth,style(s).boxShadow,getComputedStyle(el.querySelector(s),'::after').content]),
    overflow:el.scrollWidth>el.clientWidth
   };
  });
  assert(info.chrome&&info.nav==='rgba(0, 0, 0, 0)'&&info.navBorder==='0px','Single integrated title & anchor rail');
  assert(info.surface.every(([bg,border,shadow,texture])=>bg==='none'&&border==='0px'&&shadow==='none'&&texture==='none'),'One visual system across all three sections');
  assert(!info.overflow,'Release fits '+width);
  await dialog.locator('#album-booklet summary').click();
  assert(await dialog.locator('#album-booklet[open]').isVisible(),'Billie Holiday booklet exists');
  await dialog.getByRole('button',{name:'Треки',exact:true}).click();
  await page.waitForFunction(()=>document.querySelector('.insert-nav [aria-current="location"]')?.dataset.section==='album-tracks');
  await dialog.getByRole('button',{name:'Фото',exact:true}).click();
  await dialog.locator('.gallery-image').click();
  await page.locator('#photo-dialog[open]').waitFor();
  await page.keyboard.press('Escape');
 }
 console.log('PASS: responsive brand, home route, coherent release surfaces, Billie booklet, photos and track navigation.');
}
