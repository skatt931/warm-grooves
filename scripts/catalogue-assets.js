import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';

const files = ['collection.json', 'gallery.json', 'archive.json'];

// Preserve all metadata in offline copies, without the indentation of the source files.
function compact(directory,file){
  return JSON.stringify(JSON.parse(readFileSync(join(directory,file),'utf8')));
}
export function compactCatalogue(directory){
  for(const file of files)writeFileSync(join(directory,file),compact(directory,file));
}

export function catalogueAssets(directory) {
  return Object.fromEntries(files.map(file => {
    if (!directory) return [file, file];
    const version = createHash('sha256').update(compact(directory,file)).digest('hex').slice(0, 12);
    return [file, `${file}?v=${version}`];
  }));
}
