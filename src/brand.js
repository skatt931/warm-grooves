import {escapeHtml as e} from './catalogue.js';

// A setting record above three cut grooves, shared by the masthead and app icons.
export const grooveMark = `<g fill="currentColor">
 <path fill-rule="evenodd" d="M.6 16.4A15.4 15.4 0 0 1 23.8 2.7C22.9 5.3 21.7 6.1 18 7c5.8 1.4 7.3 3.2 8.3 9.2.6-3.1 1.4-5.3 3.3-6.7a15.4 15.4 0 0 1 1.8 6.6C27.7 18.2 24.7 18.3 21.6 17.6A5.9 5.9 0 0 0 10.2 14C7.2 13.5 4.1 14.1.6 16.4ZM14.3 14.9a1.65 1.65 0 0 1 3.2 1.1Z"/>
 <path d="M.8 18.5c12.4-8.1 18.6 6.4 30.5-.3l-.9 3.4C18.6 27.1 13 14 1.6 21.4ZM2.5 23.2c10.2-6.7 17.1 5.2 26.8.8a15 15 0 0 1-3.3 3.8c-8.4 1.3-13.3-7.3-21.7-2Z M5.9 27.3c5.6-3.7 11 1.6 17.1 2.5a15.5 15.5 0 0 1-17.1-2.5Z"/>
 <path fill="#fae8c1" d="M26.3.2C27 5 27.9 6 32 7c-4.1.9-5 2-5.7 6.6C25.6 9 24.7 7.9 20.6 7c4.1-1 5-2 5.7-6.8Z"/>
</g>`;

// Hand-drawn lowercase letters on a 12-unit x-height.
const bowl='M6.3 0a6.3 6.1 0 1 0 0 12.2A6.3 6.1 0 1 0 6.3 0ZM6.3 3.4a2.45 2.7 0 1 0 0 5.4 2.45 2.7 0 1 0 0-5.4Z';
const glyphs={
 w:[18.5,'M0 .3h4.2l1.5 6.8L7.4.3h3.8L13 7.1 14.4.3h4.1L15.3 12H11l-1.8-6.2L7.5 12H3.2Z'],
 a:[13,'M8.8.3h4v11.6h-4v-1.3C6.5 13.6 0 12.6 0 6.1S6.5-1.5 8.8 1.6ZM6.5 3.4a2.55 2.7 0 1 0 0 5.4 2.55 2.7 0 1 0 0-5.4Z'],
 r:[8,'M0 .3h4v2C4.8.6 6 0 8 0v4.1C5.4 4 4 5 4 7.6V12H0Z'],
 m:[19,'M0 .3h4v1.4C5.5-.6 9-.7 10.4 1.9 13-1.5 19-.6 19 4.7V12h-4V5.5c0-2.7-3.5-2.7-3.5 0V12h-4V5.5c0-2.7-3.5-2.7-3.5 0V12H0Z'],
 g:[13,'M8.8.3h4v10.6c0 7.3-11.2 7.9-12.4 1.8h4.2c.8 1.8 4.2 1.4 4.2-1.1v-1.3C6.3 13.1 0 12 0 6S6.4-1.4 8.8 1.6ZM6.5 3.3a2.55 2.6 0 1 0 0 5.2 2.55 2.6 0 1 0 0-5.2Z'],
 o:[12.6,bowl],
 v:[12.8,'M0 .3h4.2l2.2 7.1L8.7.3h4.1L8.4 12H4.3Z'],
 e:[12.1,'M12.1 7.2H3.9c.4 2.5 3.4 2.9 4.4 1.4h3.6C10 14.4 0 13.1 0 6.2 0-2.3 13-2.4 12.1 7.2ZM3.9 4.8h4.5c-.4-2.5-4-2.5-4.5 0Z'],
 s:[10.6,'M10.3 3.8H6.7c0-1.6-2.9-1.6-2.9-.3 0 1.7 6.8.4 6.8 4.9C10.6 13.5.2 13.7 0 8.2h3.8c.2 1.8 3.1 1.8 3.1.4C6.9 7 0 8.1 0 3.8 0-1.2 10.1-1.4 10.3 3.8Z']
};
function word(text){
 let x=0;
 return Array.from(text,letter=>{
  const [width,d]=glyphs[letter];
  const path=`<path transform="translate(${x.toFixed(1)} 0)" d="${d}"/>`;
  x+=width+.45;
  return path;
 }).join('');
}
const wordmark=`<g fill="currentColor" fill-rule="evenodd" transform="translate(38 1.6) skewX(-7)">
 <g transform="scale(1.13)">${word('warm')}</g>
 <g transform="translate(0 14.4) scale(.93)">${word('grooves')}</g>
</g>`;


export function collectionHome(href){
 const url=new URL(href);
 url.searchParams.delete('shelf');
 return url.pathname+url.search;
}

export function brandMarkup(href,lang){
 const label=lang==='uk'?'До колекції':'Home';
 return `<a class="brand brand-home" data-home href="${e(collectionHome(href))}" aria-label="Warm Grooves · ${e(label)}">
 <svg viewBox="0 0 118 33" width="118" height="33" aria-hidden="true">
  <g class="brand-sun">${grooveMark}</g>${wordmark}
 </svg></a>`;
}
