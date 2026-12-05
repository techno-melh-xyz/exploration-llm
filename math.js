// Softmax over the entire output vocabulary, then Top-K and Top-P.
export function distribution(logits, ranked, temperature, k, p){
 if(!Number.isFinite(temperature)||temperature<=0||!ranked.length)throw Error('Paramètres invalides');
 const max=logits[ranked[0].id];let z=0;for(const x of logits)z+=Math.exp((x-max)/temperature);if(!(z>0&&Number.isFinite(z)))throw Error('Logits non exploitables');
 const all=ranked.map(c=>({...c,logit:logits[c.id],prob:Math.exp((logits[c.id]-max)/temperature)/z}));
 const top=all.slice(0,k), mass=top.reduce((s,c)=>s+c.prob,0);let acc=0;const kept=[];
 for(const c of top){kept.push(c);acc+=c.prob;if(acc/mass>=p-1e-12)break;}
 const keptMass=kept.reduce((s,c)=>s+c.prob,0),ids=new Set(kept.map(c=>c.id));
 return {items:all.map(c=>({...c,sample:ids.has(c.id)?c.prob/keptMass:0})),keptMass,kept:kept.length,shownMass:all.slice(0,15).reduce((s,c)=>s+c.prob,0)};
}
export function sample(items,random=Math.random){let r=random();const kept=items.filter(x=>x.sample>0);for(const c of kept){r-=c.sample;if(r<=0)return c;}return kept.at(-1);}
export function cosine(a,b){if(!a.length||a.length!==b.length)throw Error('Dimensions incompatibles');let dot=0,aa=0,bb=0;for(let i=0;i<a.length;i++){dot+=a[i]*b[i];aa+=a[i]**2;bb+=b[i]**2;}return aa&&bb?Math.max(-1,Math.min(1,dot/Math.sqrt(aa*bb))):0;}
// PCA through the centered Gram matrix (N×N rather than D×D).
export function pca2(vectors){const n=vectors.length,d=vectors[0].length,mean=Array(d).fill(0);for(const v of vectors)for(let j=0;j<d;j++)mean[j]+=v[j]/n;const x=vectors.map(v=>v.map((a,j)=>a-mean[j]));const g=x.map(a=>x.map(b=>a.reduce((s,v,j)=>s+v*b[j],0)));const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);const mult=v=>g.map(row=>dot(row,v));const basis=[];const coords=[];for(let axis=0;axis<2;axis++){let v=Array.from({length:n},(_,i)=>Math.sin((i+1)*(axis+1)*1.2345));for(let iter=0;iter<100;iter++){let next=mult(v);for(const b of basis){const q=dot(next,b);next=next.map((a,i)=>a-q*b[i]);}const norm=Math.hypot(...next);if(norm<1e-12){v=Array(n).fill(0);break;}v=next.map(a=>a/norm);}basis.push(v);const eigen=Math.max(0,dot(v,mult(v)));coords.push(v.map(a=>a*Math.sqrt(eigen)));}return vectors.map((_,i)=>[coords[0][i],coords[1][i]]);}
