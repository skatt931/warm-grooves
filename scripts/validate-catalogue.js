import {readFileSync,statSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';

const pathPattern={cover:/^\/covers\/[\w.-]+\.(?:jpe?g|png|webp)$/i,gallery:/^\/(?:gallery|covers)\/[\w.-]+\.(?:jpe?g|png|webp)$/i,archive:/^\/archive\/[\w.-]+\.(?:jpe?g|png|webp)$/i};
const json=(dir,file)=>JSON.parse(readFileSync(join(dir,file),'utf8'));

export function loadCatalogue(dir='public'){
 return {records:json(dir,'collection.json'),galleries:json(dir,'gallery.json'),archives:json(dir,'archive.json')};
}

export function inspectCatalogue({records,galleries,archives,isFile}){
 const errors=[],ids=new Set(),paths=new Set(),photoFiles=new Set();
 const requirePath=(path,kind,owner)=>{
  if(typeof path!=='string'||!pathPattern[kind].test(path)){
   errors.push(`Invalid local ${kind} path (${owner}): ${String(path)}`);return;
  }
  const normalized=path.slice(1);
  if(!paths.has(normalized)&&!isFile(normalized))errors.push(`Missing local ${kind} file (${owner}): ${path}`);
  paths.add(normalized);
  if(kind!=='cover')photoFiles.add(normalized);
 };
 for(const record of records){
  if(!Number.isSafeInteger(record.id)||record.id<=0) errors.push(`Invalid release ID: ${String(record.id)}`);
  if(ids.has(String(record.id)))errors.push(`Duplicate release ID: ${record.id}`);
  ids.add(String(record.id));
  requirePath(record.cover,'cover',record.id);
 }
 for(const [kind,entries] of [['gallery',galleries],['archive',archives]]){
  for(const [id,photos] of Object.entries(entries)){
   if(!ids.has(id))errors.push(`Unknown release ID ${id} in ${kind}`);
   if(!Array.isArray(photos)){errors.push(`Invalid photo set for release ${id} in ${kind}`);continue;}
   for(const photo of photos)requirePath(photo?.src,kind,id);
  }
 }
 return {errors,photoFiles:[...photoFiles].sort(),fileCount:paths.size,releaseCount:ids.size};
}

export function validateCatalogue(dir='public'){
 const plan=inspectCatalogue({...loadCatalogue(dir),isFile:path=>statSync(join(dir,path),{throwIfNoEntry:false})?.isFile()===true});
 if(plan.errors.length)throw Error('Catalogue validation failed:\n'+plan.errors.join('\n'));
 return plan;
}

if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 const plan=validateCatalogue(process.argv[2]||'public');
 console.log(`Catalogue: ${plan.releaseCount} unique releases and ${plan.fileCount} verified local image files.`);
}
