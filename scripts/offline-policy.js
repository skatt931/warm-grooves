export const SHELL_BYTE_LIMIT=13_000_000;
export const MEDIA_BYTE_LIMIT=26_000_000;
export const MEDIA_ENTRY_LIMIT=72;

export function offlinePlan(paths, catalogueVersions={}) {
 const shell=['./'],full=[];
 for(const path of [...new Set(paths)].sort()){
  if(/^(?:gallery|archive)\/[^/]+\.(?:jpe?g|png|webp)$/i.test(path)) full.push(path);
  else if(/^(?:assets|fonts|covers|thumbs)\/|^(?:index\.html|manifest\.webmanifest|icon(?:-\d+)?\.(?:png|svg)|(?:collection|gallery|archive)\.json)$/i.test(path)) shell.push('./'+(catalogueVersions[path]||path));
 }
 return {shell,full};
}

export function runtimeEvictions(entries,maxCount,maxBytes){
 let bytes=entries.reduce((sum,entry)=>sum+entry.bytes,0),index=0;
 const remove=[];
 while(index<entries.length&&(entries.length-index>maxCount||bytes>maxBytes)){
  const entry=entries[index++];
  remove.push(entry.key);bytes-=entry.bytes;
 }
 return remove;
}
