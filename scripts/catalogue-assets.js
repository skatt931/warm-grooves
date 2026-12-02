import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';

const files = ['collection.json', 'gallery.json', 'archive.json'];

export function catalogueAssets(directory) {
  return Object.fromEntries(files.map(file => {
    if (!directory) return [file, file];
    const version = createHash('sha256').update(readFileSync(join(directory, file))).digest('hex').slice(0, 12);
    return [file, `${file}?v=${version}`];
  }));
}
