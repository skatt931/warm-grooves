async page=>{
 const assert=(ok,message)=>{if(!ok)throw Error(message);};
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.setViewportSize({width:390,height:844});
 const base='http://127.0.0.1:4173/';
 const opener=page.locator('.front-sleeve');
 const current=()=>opener.getAttribute('data-record');
 await page.goto(base);
 await opener.waitFor();
 const first=await current();
 assert(first==='3925223','The featured pressing opens the catalogue');
 assert(await page.locator('.crate-row [aria-current] img').getAttribute('src')===await opener.locator('img').getAttribute('src'),'Crate highlights the featured record');
 for(let i=0;i<2;i++){
  await page.reload();await opener.waitFor();
  assert(await current()===first,'Reload starts at the same featured pressing');
 }
 const route=()=>page.locator('.arrows [data-action=next]').evaluate(button=>{
  const selected=()=>document.querySelector('.front-sleeve').dataset.record;
  const n=Number(document.querySelector('.record-number span').textContent.match(/\d+/)[0]);
  const ids=[];
  for(let i=0;i<n;i++){ids.push(selected());button.click();}
  return ids;
 });
 const featuredPosition=await page.locator('.crate-row [aria-current]').evaluate(el=>Number(el.dataset.index));
 const stack=await route();
 assert(new Set(stack).size===68&&await current()===first,'All 68 in sequence and wraps to the first');
 await page.locator('[data-action=grid]').click();
 assert(await page.locator('.grid-record strong').first().textContent()==='Віктор Морозов','Grid starts at the first artist');
 const grid=await page.locator('.grid-record').evaluateAll(cards=>cards.map(c=>c.dataset.record));
 assert(JSON.stringify([...grid.slice(featuredPosition),...grid.slice(0,featuredPosition)])===JSON.stringify(stack),'Grid matches the complete crate ordering');
 await page.locator('.search-toggle').click();
 assert(await page.locator('#sort').inputValue()==='artist','Filters reflect the default sort');
 await page.locator('#sort').selectOption('collection');
 assert(await page.locator('.grid-record').first().getAttribute('data-record')!==grid[0],'Original order remains available');
 await page.locator('#sort').selectOption('artist');
 assert(await page.locator('.grid-record').first().getAttribute('data-record')===grid[0],'Can return to alphabetical');
 await page.goto(base+'#record-12112689');
 await page.locator('#detail-dialog[open]').waitFor();
 assert(await page.locator('#detail-title').textContent()==='Yeni Bir Gün','Direct links are unaffected');
 console.log('PASS: alphabetical startup, full navigation, grid, alternate sort and deep links');
}
