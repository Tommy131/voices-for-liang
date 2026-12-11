import {english,languageLink} from './language.js';
import {copy} from './en.js';
export function translated(text){
 if(!english)return text;
 if(Object.hasOwn(copy,text))return copy[text];
 const trimmed=text.trim();
 if(Object.hasOwn(copy,trimmed))return text.replace(trimmed,copy[trimmed]);
 if(trimmed.endsWith(' ↗'))return translated(trimmed.slice(0,-2))+' ↗';
 if(trimmed.startsWith('＋ '))return '＋ '+translated(trimmed.slice(2));
 for(const sep of ['　/　','　·　',' · ']){
   if(text.includes(sep))return text.split(sep).map(translated).join(' · ');
 }
 return text;
}
// Only authored UI is localized. User text and editable nodes are explicitly excluded.
function localize(node){
 if(node.nodeType===Node.TEXT_NODE){
   if(node.parentElement?.closest('[translate=no],textarea,script,style'))return;
   const next=translated(node.data);if(next!==node.data)node.data=next;return;
 }
 if(node.nodeType!==Node.ELEMENT_NODE||node.closest('[translate=no],textarea,script,style'))return;
 for(const attr of ['aria-label','placeholder','alt']){
   if(node.hasAttribute(attr))node.setAttribute(attr,translated(node.getAttribute(attr)));
 }
 for(const child of node.childNodes)localize(child);
}
languageLink();
if(english){
 localize(document.documentElement);
 new MutationObserver(records=>{for(const r of records){if(r.type==='characterData')localize(r.target);else r.addedNodes.forEach(localize);}}).observe(document.documentElement,{subtree:true,childList:true,characterData:true});
}
