import assert from 'node:assert/strict';
import {distribution,sample,cosine,pca2} from './math.js';
import {examples,pairs} from './data.js';
const logits=[4,2,0,-1], ranked=logits.map((_,id)=>({id,text:String(id)}));
const d=distribution(logits,ranked,1,4,1);assert.ok(Math.abs(d.items.reduce((s,x)=>s+x.prob,0)-1)<1e-10);assert.ok(Math.abs(d.items.reduce((s,x)=>s+x.sample,0)-1)<1e-10);
assert.ok(distribution(logits,ranked,.1,4,1).items[0].prob>d.items[0].prob);assert.equal(distribution(logits,ranked,1,1,1).items[0].sample,1);assert.equal(distribution(logits,ranked,1,4,.5).kept,1);assert.equal(sample(d.items,()=>0).id,0);assert.equal(cosine([1,0],[1,0]),1);assert.equal(cosine([1,0],[0,1]),0);assert.equal(cosine([1,0],[-1,0]),-1);
const p=pca2([[1,0],[-1,0],[0,1],[0,-1]]);assert.equal(p.length,4);assert.ok(p.flat().every(Number.isFinite));const q=pca2([[1,2],[1,2]]);assert.ok(q.flat().every(x=>x===0));for(const e of Object.values(examples))assert.equal(e.texts.length,4);assert.ok(pairs.every(p=>p.a&&p.b&&p.target));console.log('Tests réussis.');
