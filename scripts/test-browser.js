import {spawnSync} from 'node:child_process';
import {mkdirSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
for(const port of [5173,4173]){
 try{const response=await fetch(`http://127.0.0.1:${port}/`,{signal:AbortSignal.timeout(3000)});if(!response.ok)throw Error('HTTP '+response.status);}
 catch{console.error(`Start ${port===5173?'npm run dev':'npm run preview'} in another terminal before running browser checks.`);process.exit(1);}
}
mkdirSync('output/playwright',{recursive:true});
const cli=resolve('node_modules/.bin/playwright-cli');
const session=`vinyl-check-${Date.now()}`;
function run(args,name){
 const result=spawnSync(cli,[`-s=${session}`,...args],{encoding:'utf8',timeout:180000});
 const output=(result.stdout||'')+(result.stderr||'');
 writeFileSync(`output/playwright/${name}.log`,output);
 if(result.status!==0||output.includes('### Error'))throw Error(`${name} failed. See output/playwright/${name}.log\n${output.slice(-1800)}`);
 console.log(`PASS ${name}`);
}
try{
 run(['open','http://127.0.0.1:5173/'],'browser-open');
 run(['run-code','--filename','tests/browser-checks.cjs'],'browser-regression');
 run(['run-code','--filename','tests/gallery-checks.cjs'],'gallery-regression');
 run(['run-code','--filename','tests/gallery-expansion-browser.cjs'],'prague-archive-and-printed-fold');
 run(['run-code','--filename','tests/booklet-browser.cjs'],'sleeve-booklet');
 run(['run-code','--filename','tests/pressing-browser.cjs'],'pressing-reader');
 run(['run-code','--filename','tests/listen-later-browser.cjs'],'listen-later');
 run(['run-code','--filename','tests/editorial-browser.cjs'],'editorial-booklets');
 run(['run-code','--filename','tests/cinema-shelf-browser.cjs'],'cinema-shelf-mobile');
 run(['run-code','--filename','tests/shelf-visual-browser.cjs'],'shelf-visual');
 run(['run-code','--filename','tests/shelf-simplification-browser.cjs'],'shelf-simplification');
 run(['run-code','--filename','tests/curated-shelves-browser.cjs'],'curated-shelves');
 run(['run-code','--filename','tests/navigation-browser.cjs'],'navigation-flow');
 run(['run-code','--filename','tests/collection-return-browser.cjs'],'collection-home-return');
 run(['run-code','--filename','tests/controls-flow-browser.cjs'],'controls-flow');
 run(['run-code','--filename','tests/crate-motion-browser.cjs'],'crate-performance-and-touch');
 run(['run-code','--filename','tests/motion-continuity-browser.cjs'],'motion-continuity');
 run(['run-code','--filename','tests/tactile-crate-browser.cjs'],'full-bleed-and-physical-vinyl');
 run(['run-code','--filename','tests/alphabetical-start.cjs'],'alphabetical-catalogue');
 run(['run-code','--filename','tests/lyrics-browser.cjs'],'lyrics-reader');
 run(['run-code','--filename','tests/release-flow-browser.cjs'],'release-section-and-track-flow');
 run(['run-code','--filename','tests/release-visual-browser.cjs'],'release-visual-coherence');
 run(['run-code','--filename','tests/disclosure-browser.cjs'],'release-disclosures-and-glass');
 run(['run-code','--filename','tests/interrupted-transfer.cjs'],'interrupted-transfer');
 run(['run-code','--filename','tests/mobile-search.cjs'],'mobile-search');
 run(['run-code','--filename','tests/experience-checks.cjs'],'physical-experience');
 run(['run-code','--filename','tests/presentation-regressions.cjs'],'presentation-regressions');
 run(['run-code','--filename','tests/offline-checks.cjs'],'offline-and-touch');
 console.log('All browser checks passed. Screenshots and logs: output/playwright/');
}catch(error){console.error(error.message);process.exitCode=1;}
finally{spawnSync(cli,[`-s=${session}`,'close'],{encoding:'utf8',timeout:15000});}
