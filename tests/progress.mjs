import assert from 'node:assert/strict';import {mergeProgress,validProgress} from '../src/progress-model.mjs';
const base={done:[],wrong:[],mastered:[],day:0,drafts:{a:'old'},history:{x:{status:'new',attempts:2,due:100}},screen:{}};
assert(validProgress(base));assert(!validProgress({...base,drafts:[]}));
const local=structuredClone(base),remote=structuredClone(base);local.history.x.status='review';local.history.x.due=200;remote.drafts.b='remote answer';remote.history.y={status:'known',due:300,attempts:3};const merged=mergeProgress(base,local,remote);assert.equal(merged.history.x.status,'review');assert.equal(merged.history.x.attempts,2);assert.equal(merged.drafts.b,'remote answer');assert.equal(merged.history.y.attempts,3);
assert.deepEqual(mergeProgress(base,base,remote),remote);assert.deepEqual(mergeProgress(base,local,base),local);
const newer=structuredClone(local);newer.drafts.a='typed during upload';const applied=mergeProgress(local,newer,merged);assert.equal(applied.drafts.a,'typed during upload');assert.equal(applied.drafts.b,'remote answer');
console.log('PASS: three-way sync preserves unrelated remote updates, due dates, attempts and edits made during upload.');
