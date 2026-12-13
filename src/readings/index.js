import {classics} from './classics.js';
import {jazz} from './jazz.js';
import {rock} from './rock.js';
import {songs} from './songs.js';
import {sleeves} from './sleeves.js';
import {labels} from './labels.js';

const readings={...classics,...jazz,...rock,...songs,...sleeves};

// A label or a track list is a reference, separate from a signed sleeve essay.
export function readingFor(id,source){
 const label=labels[id];
 if(source.text?.cs)return {...source,kind:'reference'};
 if(label)return {
  ...source,kind:'reference',
  text:{...source.text,cs:label.cs},
  credit:{...source.credit,cs:label.creditCs}
 };
 return {...source,...readings[id]};
}
