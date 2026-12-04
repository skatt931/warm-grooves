import {readdir,readFile,stat,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {relative} from 'node:path';
import {catalogueAssets} from './catalogue-assets.js';
import {MEDIA_BYTE_LIMIT,MEDIA_ENTRY_LIMIT,SHELL_BYTE_LIMIT,offlinePlan,runtimeEvictions} from './offline-policy.js';

const directory=process.argv[2]||'dist';
const files=await readdir(directory,{recursive:true,withFileTypes:true});
const paths=files.filter(f=>f.isFile()).map(f=>relative(directory,`${f.parentPath}/${f.name}`).replaceAll('\\','/'));
const {shell,full}=offlinePlan(paths,catalogueAssets(directory));
const sizes={};
let shellBytes=0;
const shellHash=createHash('sha256');
for(const filename of ['./build-sw.js','./offline-policy.js'])shellHash.update(await readFile(new URL(filename,import.meta.url)));
for(const url of shell.slice(1)){
 const file=url.slice(2).split('?')[0];
 const data=await readFile(`${directory}/${file}`);
 shellHash.update(url).update(data);shellBytes+=data.length;
}
if(shellBytes>SHELL_BYTE_LIMIT)throw Error(`Offline shell exceeds ${SHELL_BYTE_LIMIT} bytes (${shellBytes}); optimize thumbnails/covers before publishing.`);
const mediaHash=createHash('sha256');
for(const path of full){
 sizes[path]=(await stat(`${directory}/${path}`)).size;
 mediaHash.update(path).update(await readFile(`${directory}/${path}`));
}

const CACHE='warm-grooves-shell-'+shellHash.digest('hex').slice(0,12);
const MEDIA='warm-grooves-media-'+mediaHash.digest('hex').slice(0,12);
await writeFile(`${directory}/sw.js`,`const CACHE=${JSON.stringify(CACHE)};
const MEDIA=${JSON.stringify(MEDIA)};
const ASSETS=${JSON.stringify(shell)};
const SIZES=${JSON.stringify(sizes)};
const MAX_BYTES=${MEDIA_BYTE_LIMIT};
const MAX_ENTRIES=${MEDIA_ENTRY_LIMIT};
const PREFIX='warm-grooves-';
const offlineEvictions=${runtimeEvictions.toString()};

self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE&&key!==MEDIA).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
const scope=new URL(self.registration.scope);
const inScope=url=>url.origin===scope.origin&&url.pathname.startsWith(scope.pathname);
const pathOf=url=>{try{return decodeURIComponent(url.pathname.slice(scope.pathname.length));}catch{return "";}};
const imageBytes=url=>SIZES[pathOf(url)]||0;
let cacheWrites=Promise.resolve();
function cacheMedia(cache,request,response){
 const write=cacheWrites.then(async()=>{
  const keys=await cache.keys();
  const url=request.url;
  const entries=keys.filter(key=>key.url!==url).map(key=>({key,bytes:imageBytes(new URL(key.url))}));
  // Remove old entries before storing the new asset so we don't exceed the budget during eviction.
  for(const old of offlineEvictions([...entries,{key:request,bytes:imageBytes(new URL(url))}],MAX_ENTRIES,MAX_BYTES))await cache.delete(old);
  await cache.put(request,response);
 });
 cacheWrites=write.catch(()=>{});return cacheWrites;
}
async function media(request){
 // Cache failures (private mode, quota) must not prevent online image loading.
 const cache=await caches.open(MEDIA).catch(()=>null);
 const cached=cache&&await cache.match(request).catch(()=>null);
 if(cached)return cached;
 const response=await fetch(request);
 if(cache&&response.ok&&response.status===200&&response.headers.get('content-type')?.startsWith('image/')&&imageBytes(new URL(request.url))<=MAX_BYTES){
  await cacheMedia(cache,request,response.clone());
 }
 return response;
}
async function shellFetch(request){
 const cache=await caches.open(CACHE).catch(()=>null);
 return (cache&&await cache.match(request,{ignoreVary:true}).catch(()=>null))||fetch(request);
}
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||!inScope(url))return;
 if(request.mode==='navigate'){
  event.respondWith(fetch(request).catch(()=>caches.open(CACHE).then(cache=>cache.match('./')).then(value=>value||Response.error())));
  return;
 }
 if(request.destination==='image'&&imageBytes(url)>0&&!request.headers.has('range')){
  event.respondWith(media(request));
  return;
 }
 event.respondWith(shellFetch(request));
});
`);
console.log(`Offline shell: ${shell.length} assets, ${(shellBytes/1e6).toFixed(2)} MB; ${full.length} full images on demand (runtime cap ${MEDIA_ENTRY_LIMIT} photos / ${MEDIA_BYTE_LIMIT/1e6} MB).`);
