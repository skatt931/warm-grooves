import {compactCatalogue} from './catalogue-assets.js';
import sharp from 'sharp';
import {mkdir,stat} from 'node:fs/promises';
import {dirname,join} from 'node:path';
import {validateCatalogue} from './validate-catalogue.js';

const dir=process.argv[2]||'dist';
const {photoFiles}=validateCatalogue(dir);
compactCatalogue(dir);
const paths=photoFiles.map(path=>[join(dir,path),join(dir,'thumbs',path)]);
await Promise.all([...new Set(paths.map(([,dest])=>dirname(dest)))].map(path=>mkdir(path,{recursive:true})));
let bytes=0;
for(let start=0;start<paths.length;start+=8)await Promise.all(paths.slice(start,start+8).map(async([source,dest])=>{
 const photo=sharp(source).autoOrient().resize({width:192,height:192,fit:'inside',withoutEnlargement:true});
 if(/\.jpe?g$/i.test(dest))photo.jpeg({quality:69,mozjpeg:true});
 else if(/\.png$/i.test(dest))photo.png({palette:true,compressionLevel:9,quality:76});
 else photo.webp({quality:70});
 await photo.toFile(dest);
 bytes+=(await stat(dest)).size;
}));
console.log(`Gallery previews: ${paths.length} resized images (${(bytes/1e6).toFixed(2)} MB).`);
