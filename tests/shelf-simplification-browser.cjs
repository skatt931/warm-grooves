async page=>{
 await page.addInitScript(()=>localStorage.setItem('vinyl-language','uk'));
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.setViewportSize({width:390,height:844});
 await page.goto('http://127.0.0.1:4173/');
 const curated=page.getByRole('region',{name:'Кіно без екрана'});
 await curated.waitFor();
 if(await page.getByRole('heading',{name:'Дещо з полиці'}).count())throw Error('Generic shelf remains');
 if(await curated.getByRole('button').count()!==6)throw Error('Curated shelf lost releases');
 await page.getByRole('button',{name:'Усі платівки',exact:true}).click();
 await page.locator('.grid-record').first().waitFor();
 if((await page.locator('.grid-record').count())!==(await (await page.request.get('http://127.0.0.1:4173/collection.json')).json()).length)throw Error('All-record grid lost a release');
 await page.getByRole('button',{name:'За настроєм',exact:true}).click();
 await page.locator('.mood-group').first().waitFor();
 console.log('PASS: generic shelf absent, the curated shelf and full catalogue work.');
}
