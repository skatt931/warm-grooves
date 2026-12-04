async (page,base='http://127.0.0.1:4173/')=>{
 const assert=(ok,message)=>{if(!ok)throw Error(message);};
 await page.addInitScript(()=>{localStorage.setItem('vinyl-language','uk');localStorage.setItem('vinyl-motion','on');});
 const dialog=page.locator('#detail-dialog');
 const back=dialog.getByRole('button',{name:'Назад до колекції',exact:true});
 const wait=fn=>page.waitForFunction(fn,null,{polling:40});
 const open=async url=>{
  await page.goto(base+url,{waitUntil:'domcontentloaded'});
  await page.locator('.front-sleeve').waitFor();
 };
 const top=async()=>{
  await dialog.waitFor({state:'hidden'});
  await wait(()=>scrollY===0&&!location.hash&&!document.body.classList.contains('modal-open'));
  assert(await page.locator('[data-home]').evaluate(el=>el===document.activeElement),'Explicit Back directs keyboard focus to the top');
 };
 for(const width of [390,1440]){
  await page.setViewportSize({width,height:844});
  await page.emulateMedia({reducedMotion:'reduce'});
  await open('?shelf=last-tram#from-my-shelf');
  const card=page.locator('.cinema-card[data-record="4492798"]');
  await card.click();await dialog.waitFor();await back.click();await top();
  assert(new URL(page.url()).searchParams.get('shelf')==='last-tram','Navigation does not discard the selected shelf');
  await page.locator('header .search-toggle').click();
  await page.locator('#search').fill('Glenn Miller');
  await page.getByRole('button',{name:'За настроєм',exact:true}).click();
  await page.locator('.grid-record').first().click();await back.click();await top();
  assert(await page.locator('.grid-record').count()===2,'Back keeps both Glenn results (got '+await page.locator('.grid-record').count()+', query '+await page.locator('#search').inputValue()+')');
  await open('?shelf=crossing-borders#record-773190');
  await back.click();await top();
  await page.locator('.front-sleeve').click();
  await dialog.waitFor();await back.click();await top();
  console.log('PASS explicit top return from editorial shelf, filtered grid, deep link and crate at '+width);
 }
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.locator('.front-sleeve').evaluate(el=>el.click());
 await dialog.waitFor();
 await page.locator('.transfer-layer').waitFor({state:'detached'});
 const state=await back.evaluate(button=>{
  const d=button.closest('dialog');
  d.scrollTop=d.querySelector('#album-tracks').offsetTop;
  const before=d.scrollTop;
  button.click();
  return {before,after:d.scrollTop};
 });
 assert(state.before>100&&state.before===state.after,'Closing from tracks does not jump back inside the open release');
 await top();
 console.log('PASS the closing animation starts in place before returning to the top');
}
