const obj=x=>x&&typeof x==='object'&&!Array.isArray(x);
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
export function mergeProgress(base,local,remote){
 if(same(local,base))return remote;
 if(same(remote,base)||same(local,remote))return local;
 if(obj(local)&&obj(remote)){
  const out={};for(const k of new Set([...Object.keys(base||{}),...Object.keys(local),...Object.keys(remote)])){
   if(['__proto__','constructor','prototype'].includes(k))continue;
   const v=mergeProgress(base?.[k],local[k],remote[k]);if(v!==undefined)out[k]=v;
  }return out;
 }return local;
}
export function validProgress(p){if(JSON.stringify(p).match(/"(?:__proto__|constructor|prototype)"\s*:/))return false;return obj(p)&&Array.isArray(p.done)&&p.done.every(x=>typeof x==='string')&&Array.isArray(p.wrong)&&p.wrong.every(x=>Number.isInteger(x)&&x>=0)&&Array.isArray(p.mastered)&&p.mastered.every(x=>Number.isInteger(x)&&x>=0)&&obj(p.drafts)&&Object.values(p.drafts).every(x=>typeof x==='string')&&Number.isInteger(p.day)&&p.day>=0&&(!p.history||obj(p.history))&&(!p.screen||obj(p.screen));}
