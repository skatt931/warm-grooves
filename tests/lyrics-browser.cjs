async page=>{
 const assert=(ok,message)=>{if(!ok)throw Error(message);};
 await page.addInitScript(()=>localStorage.setItem('vinyl-language','en'));
 await page.setViewportSize({width:390,height:844});
 const requests=[];
 await page.route('https://lrclib.net/api/search**',route=>{
  const params=new URL(route.request().url()).searchParams;
  const title=params.get('track_name');
  requests.push([title,params.get('artist_name')]);
  const hit={artistName:'Pink Floyd',trackName:title,albumName:'The Dark Side of the Moon'};
  if(title==='Money'&&requests.filter(([t])=>t===title).length===1)return route.fulfill({status:503});
  const result=title==='Time'?{...hit,plainLyrics:'Line 1\n\nLine 2 <img>'}:
   title==='On The Run'?{...hit,instrumental:true}:{...hit,artistName:'Different',plainLyrics:'Wrong artist'};
  return route.fulfill({json:[result]});
 });
 await page.goto('http://127.0.0.1:4173/#record-3925223');
 await page.locator('[aria-controls=album-tracks]').click();
 await page.waitForFunction(()=>document.querySelector('.track-heading').getBoundingClientRect().top<140);
 assert(!requests.length,'No automatic lyric lookups');
 const row=index=>page.locator('.tracklist .song').nth(index);
 const toggle=async index=>{
  await row(index).locator('summary').click();
  await page.waitForFunction(()=>!document.querySelector('.song[data-folding]'));
 };
 await toggle(3);
 await row(3).locator('.lyrics.has-verse').waitFor();
 assert(requests[0].join('/')==='Time/Pink Floyd','Original title matched');
 assert((await row(3).innerText()).includes('Line 2 <img>')&&!await row(3).locator('img').count(),'Lyrics are plain text');
 await toggle(3);
 await toggle(3);
 assert(requests.length===1,'Reopening the same song reuses the loaded lyrics');
 await toggle(3);
 await toggle(2);
 await row(2).getByText('Instrumental',{exact:false}).first().waitFor();
 await toggle(5);
 await row(5).getByRole('button',{name:'Try again'}).click();
 await row(5).getByText('No matching lyrics found.',{exact:false}).first().waitFor();
 assert((await row(5).locator('a').getAttribute('href')).includes('Pink%20Floyd%20Money'),'Fallback search uses the requested artist and title');
 assert(await page.locator('#detail-dialog').evaluate(el=>el.scrollWidth<=el.clientWidth),'Lyrics fit mobile');
 console.log('PASS: on-demand song sheets, text safety, repeat, instrumental, error and fallback search.');
}
