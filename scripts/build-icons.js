import {writeFile} from 'node:fs/promises';
import sharp from 'sharp';
import {grooveMark} from '../src/brand.js';

const icon=(radius,scale)=>`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" color="#e9a87f">
 <rect width="64" height="64" rx="${radius}" fill="#191c18"/>
 <g transform="translate(32 32) scale(${scale}) translate(-16 -16)">${grooveMark}</g>
</svg>\n`;

await writeFile('public/icon.svg',icon(13,1.66));
for(const size of [192,512]){
 await sharp(Buffer.from(icon(0,1.45)),{density:720}).resize(size,size).png().toFile('public/icon-'+size+'.png');
}
