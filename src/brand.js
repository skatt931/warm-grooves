import {escapeHtml as e} from './catalogue.js';

/* A set of interrupted grooves meeting the stylus. Shared by header and app icon. */
export const grooveMark = '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="1.7" d="M25.4 8.3A12.6 12.6 0 1 0 25.8 23.2"/><path stroke-width="1.55" d="M22.4 10.8A8.5 8.5 0 1 0 22.8 21.3"/><path stroke-width="1.45" d="M19.2 13.4a4.5 4.5 0 1 0 .4 5.2"/><path stroke-width="1.65" d="m27.9 5.9-4.1 8.4-5.6 3.2"/></g><circle fill="currentColor" cx="15.9" cy="16.1" r="1.05"/>';

export function collectionHome(href){
 const url=new URL(href);
 url.searchParams.delete('shelf');
 return url.pathname+url.search;
}

export function brandMarkup(href,lang){
 const label=lang==='uk'?'До колекції':'Home';
 return `<a class="brand brand-home" data-home href="${e(collectionHome(href))}" aria-label="Warm Grooves · ${e(label)}">
 <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">${grooveMark}</svg>
 <span aria-hidden="true" class="brand-wordmark">Warm <span>Grooves</span></span></a>`;
}
