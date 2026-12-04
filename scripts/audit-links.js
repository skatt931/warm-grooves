import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {loadCatalogue} from './validate-catalogue.js';

const blockingCodes=new Set([401,403,407,429,451]);
const ambiguousCodes=new Set([404,405,410,501]);
const deadCodes=new Set([404,410]);

function isPublicWebUrl(url){
 return ['http:','https:'].includes(url.protocol)&&!url.username&&!url.password
  &&!(url.hostname==='localhost'||url.hostname.endsWith('.localhost')||/^\[|^\d+(?:\.\d+){3}$/.test(url.hostname));
}

export function isSearchLink(url){
 const host=url.hostname.replace(/^www\./,'');
 return ((host==='youtube.com'||host==='m.youtube.com')&&(url.pathname==='/results'||url.searchParams.has('search_query')))
  ||(host==='commons.wikimedia.org'&&(url.searchParams.has('search')||/Special:(?:MediaSearch|Search)/i.test(url.pathname)));
}

function markdownValues(markdown){
 const links=[];
 for(const start of markdown.matchAll(/\]\((https?:\/\/)/g)){
  const offset=start.index+2;
  let depth=1,i=offset;
  for(;i<markdown.length&&depth;i++){
   if(markdown[i]==='(')depth++;
   if(markdown[i]===')')depth--;
   if(markdown[i]==='\n')break;
  }
  if(!depth)links.push(markdown.slice(offset,i-1).trim());
 }
 return links;
}

export function collectLinks({records,galleries,archives},additional=[]){
 const links=new Map();
 function add(raw,context){
  if(typeof raw!=='string')return;
  try{
   const url=new URL(raw);
   if(!isPublicWebUrl(url))return;
   const value=links.get(url.href)||{url:url.href,search:isSearchLink(url),contexts:[]};
   if(!value.contexts.includes(context))value.contexts.push(context);
   links.set(url.href,value);
  }catch{/* Catalogue is also independently validated during build. */}
 }
 for(const r of records){
  const prefix=`release ${r.id}`;
  [r.url,r.gallery,...(r.sources||[])].forEach(value=>add(value,prefix));
  for (const note of [...Object.values(r.sectionsUk||{}),...Object.values(r.sectionsEn||{})]) {
   if(typeof note==='string')markdownValues(note).forEach(l=>add(l,prefix+' note'));
  }
 }
 for(const [id,photos] of Object.entries(archives))for(const p of photos){
  [p.source,p.page,p.originalUrl].forEach(url=>add(url,`archive ${id}`));
 }
 for(const additionalLink of additional){
  const {url,context='editorial'}=typeof additionalLink==='string'?{url:additionalLink}:additionalLink;
  add(url,context);
 }
 return [...links.values()].sort((a,b)=>a.url.localeCompare(b.url));
}

async function safeRequest(raw,method,fetchImpl,timeout){
 let url=new URL(raw);
 const signal=AbortSignal.timeout(timeout);
 for(let redirect=0;redirect<=5;redirect++){
  if(!isPublicWebUrl(url))throw Error('Non-public redirect target');
  const response=await fetchImpl(url,{method,signal,redirect:'manual',headers:method==='GET'?{'Range':'bytes=0-2047'}:{}});
  const target=response.headers.get('Location');
  await response.body?.cancel().catch(()=>{});
  if(response.status>=300&&response.status<400&&target){url=new URL(target,url);continue;}
  return response.status;
 }
 throw Error('Too many redirects');
}

export async function probeExternalLink(raw,{fetchImpl=fetch,timeout=6000}={}){
 try{
  const url=new URL(raw);
  if(isSearchLink(url))return {status:'search'};
  let code=await safeRequest(url,'HEAD',fetchImpl,timeout);
  // Some sites intentionally reject HEAD and content may still be healthy. Confirm missing only via GET.
  if(ambiguousCodes.has(code)||blockingCodes.has(code)) code=await safeRequest(url,'GET',fetchImpl,timeout);
  if(code>=200&&code<300)return {status:'ok',code};
  if(deadCodes.has(code))return {status:'dead',code};
  if(blockingCodes.has(code))return {status:'blocked',code};
  return {status:'unknown',code};
 }catch(error){return {status:'unknown',detail:error instanceof Error?error.name:'request error'};}
}

async function run(){
 const options=new Set(process.argv.slice(2));
 const value=(name)=>[...options].find(flag=>flag.startsWith(name+'='))?.slice(name.length+1);
 const limit=Number(value('--limit')||'0');
 const dataset=loadCatalogue();
 const editorial=await import('../src/booklet.js').catch(()=>({}));
 const extra=typeof editorial.editorialAuditLinks==='function'?editorial.editorialAuditLinks():[];
 const links=collectLinks(options.has('--editorial')?{records:[],galleries:{},archives:{}}:dataset,extra);
 const filtered=links.filter(link=>!value('--host')||new URL(link.url).hostname===value('--host'));
 const relevant=filtered.filter(link=>!link.search);
 const candidates=limit>0?relevant.slice(0,limit):relevant;
 const results=[];
 if(options.has('--check')){
  // Avoid concurrent bursts at the same archive, and keep the total number small.
  const groups=Map.groupBy(candidates, link=>new URL(link.url).hostname);
  const runs=[...groups.values()];
  let next=0;
  await Promise.all(Array.from({length:Math.min(4,runs.length)},async()=>{
   for(let index=next++;index<runs.length;index=next++)for(const link of runs[index]){
    results.push({...link,...await probeExternalLink(link.url)});
   }
  }));
 }else results.push(...candidates.map(link=>({...link,status:'unchecked'})));
 results.push(...filtered.filter(link=>link.search).map(link=>({...link,status:'search'})));
 const counts=Object.fromEntries([...Map.groupBy(results,x=>x.status)].map(([key,items])=>[key,items.length]));
 if(options.has('--json'))console.log(JSON.stringify({counts,results:results.sort((a,b)=>a.url.localeCompare(b.url))},null,2));
 else{
  console.log(Object.entries(counts).map(([status,count])=>`${status}: ${count}`).join(', '));
  for(const item of results.filter(x=>['dead','blocked','unknown'].includes(x.status)))console.log(`${item.status} ${item.code||item.detail}: ${item.url}`);
  if(!options.has('--check'))console.log('Inventory only: add --check for one read-only HTTP pass.');
  else console.log('HTTP status cannot confirm embedded playback, media identity, or access in other regions.');
 }
 if(options.has('--strict')&&results.some(x=>x.status==='dead'))process.exitCode=1;
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url)await run();
