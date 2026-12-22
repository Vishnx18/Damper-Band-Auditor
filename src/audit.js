/** Fixed 100 kg mode, 5 kg cartridge, 10 Hz reference, 1.5% primary damping. */
export const rpm0=600, mu=.05, c=.03, K=100*(20*Math.PI)**2;
export const catalog=[.86,.90,.94,.98,1.02,1.06].flatMap(tune=>
  [.06,.10,.14,.18,.22,.26].map(damping=>({tune,damping})));
const bounds=[-.19,.21]; // z = (rpm/600)^2 - 1
const U=[1,1];
const sum=(...ps)=>ps.reduce((a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0)+(b[i]??0)));
const scale=(a,s)=>a.map(x=>s*x);
const times=(a,b)=>{
  const c=Array(a.length+b.length-1).fill(0);
  a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]+=x*y));
  return c;
};
const sq=p=>times(p,p);
const diff=p=>p.slice(1).map((x,i)=>x*(i+1));
const val=(p,x)=>p.reduceRight((s,a)=>s*x+a,0);
const unique=a=>a.sort((x,y)=>x-y).filter((x,i,b)=>!i||x-b[i-1]>1e-10);

/** Distinct real roots on a closed interval. Zero polynomial has no isolated roots. */
export function roots(poly,l,r){
  const norm=Math.max(...poly.map(Math.abs));
  if(!norm)return [];
  const p=poly.map(x=>x/norm);
  while(p.length&&Math.abs(p.at(-1))<1e-15)p.pop();
  if(p.length<2)return [];
  if(p.length===2){
    const x=p[0]===0?0:-p[0]/p[1];return x>=l&&x<=r?[x]:[];
  }
  const knots=unique([l,...roots(diff(p),l,r),r]);
  const out=knots.filter(x=>Math.abs(val(p,x))<1e-13);
  for(let i=1;i<knots.length;i++){
    let a=knots[i-1],b=knots[i],fa=val(p,a);
    if(fa*val(p,b)>=0)continue;
    for(let k=0;k<52&&b-a>1e-14;k++){
      const x=(a+b)/2;
      const fx=val(p,x);if(fx===0){a=b=x;break;}
      if(fa*fx>0)a=x;else b=x;
    }
    out.push((a+b)/2);
  }
  return unique(out);
}
function check(s,d){
  const valid=(x,a,b)=>Number.isFinite(x)&&x>=a&&x<=b;
  if(!s||!valid(s.spread,0,.4)||!valid(s.forceN,1,500)||!valid(s.primaryMM,.1,20)
    ||!valid(s.strokeMM,.1,50)||!valid(d?.tune,.8,1.2)||!valid(d.damping,.04,.4))
    throw new RangeError('Check stiffness spread, force, motion limits and tuning');
}
function projected(q,s,endpoints){
  if(endpoints)return 1+(q>1?1:-1)*s.spread;
  return Math.min(1+s.spread,Math.max(1-s.spread,q));
}
/** At fixed speed both amplitudes attain their maxima at the same support. */
export function response(s,d,rpm,endpoints=false){
  check(s,d);
  if(!Number.isFinite(rpm)||rpm<0||rpm>1200)throw new RangeError('Invalid speed');
  const u=(rpm/rpm0)**2,a=d.tune**2,b=2*d.tune*d.damping,H=(a-u)**2+b*b*u;
  const q=u+mu*u*(a*(a-u)+b*b*u)/H;
  const stiffness=projected(q,s,endpoints);
  const primary=s.forceN*1000/K/Math.hypot(stiffness-q,Math.sqrt(u)*(c+mu*b*u*u/H));
  const stroke=primary*u/Math.sqrt(H);
  const x=primary/s.primaryMM,y=stroke/s.strokeMM;
  return {rpm,stiffness,primary,stroke,use:Math.max(x,y),limit:x>=y?'primary':'stroke'};
}
const rpm=z=>rpm0*Math.sqrt(1+z);
export function audit(s,d,endpoints=false){
  check(s,d);
  const a=d.tune**2,b=2*d.tune*d.damping,V=[a-1,-1],u2=sq(U);
  const H=sum(sq(V),scale(U,b*b));
  const Q=times(U,sum(H,scale(V,mu*a),scale(U,mu*b*b)));
  const J=times(U,sq(sum(scale(H,c),scale(u2,mu*b))));
  const F=s.forceN*1000/K;
  const numerators=[scale(sq(H),(F/s.primaryMM)**2),scale(times(u2,H),(F/s.strokeMM)**2)];
  const switches=endpoints?[1]:[1-s.spread,1+s.spread];
  const cuts=unique([...bounds,...switches.flatMap(p=>roots(sum(Q,scale(H,-p)),...bounds))]);
  const at=z=>response(s,d,rpm(z),endpoints);
  let peak=at(cuts[0]);
  const edges=[...cuts];
  for(let i=1;i<cuts.length;i++){
    const l=cuts[i-1],r=cuts[i],mid=(l+r)/2,q=val(Q,mid)/val(H,mid);
    const p=projected(q,s,endpoints);
    const D=p===q?J:sum(J,sq(sum(scale(H,p),scale(Q,-1))));
    for(const N of numerators){
      const deriv=sum(times(diff(N),D),scale(times(N,diff(D)),-1));
      for(const z of [l,r,...roots(deriv,l,r)]){
        const point=at(z);if(point.use>peak.use)peak=point;
      }
      edges.push(...roots(sum(N,scale(D,-1)),l,r));
    }
  }
  const sorted=unique(edges),bands=[];
  for(let i=1;i<sorted.length;i++){
    const l=sorted[i-1],r=sorted[i];
    if(at((l+r)/2).use>1){
      if(bands.length&&Math.abs(bands.at(-1)[1]-rpm(l))<1e-7)bands.at(-1)[1]=rpm(r);
      else bands.push([rpm(l),rpm(r)]);
    }
  }
  return {peak,bands,width:bands.reduce((a,[l,r])=>a+r-l,0)};
}
export function study(s){
  const rows=catalog.map((d,id)=>({id,...d,full:audit(s,d),ends:audit(s,d,true)}));
  const best=k=>rows.reduce((a,b)=>b[k].peak.use<a[k].peak.use?b:a).id;
  return {inputs:s,optimal:best('full'),baseline:best('ends'),rows};
}
