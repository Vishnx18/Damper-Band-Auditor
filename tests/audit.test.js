import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync,spawnSync} from 'node:child_process';
import {runInNewContext} from 'node:vm';
import {K,catalog,study,audit,response,roots} from '../src/audit.js';
const s=JSON.parse(readFileSync('examples/study.json')),result=study(s),d=catalog[20];
const near=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,[a,b].join(' vs '));
test('double root and two ends',()=>{
  assert.deepEqual(roots([0,0,-1,0,1],-1,1).map(x=>Math.round(x*1e8)/1e8),[-1,0,1]);
});
test('constant and linear polynomials',()=>{
  assert.deepEqual(roots([0,0],0,1),[]);assert.deepEqual(roots([2,-4],0,1),[.5]);
});
test('static compliance and zero relative motion',()=>{
  const hit=response(s,d,0);near(hit.primary,s.forceN*1000/(K*.75));near(hit.stroke,0);
});
test('resonant tuning ratio',()=>{
  const v=response(s,d,600*d.tune);near(v.stroke/v.primary,1/(2*d.damping));
});
test('all cartridges covered once',()=>assert.equal(new Set(catalog.map(JSON.stringify)).size,36));
test('baseline misses interior stiffness',()=>{
  assert.equal(result.optimal,14);assert.equal(result.baseline,20);
  const {full,ends}=result.rows[20];
  assert.ok(ends.peak.use<1&&full.peak.use>1);
  near(full.peak.stiffness,.9095109713);near(full.width,1.580763575);
});
test('all threshold boundaries replay',()=>{
  for(const {id,full,ends} of result.rows)for(const r of [full,ends])
    for(const v of r.bands.flat())if(v>540&&v<660)near(response(s,catalog[id],v,r===ends).use,1);
});
test('no spread collapses both models',()=>{
  for(const r of study({...s,spread:0}).rows)near(r.ends.peak.use,r.full.peak.use);
});
test('positive linear load scaling',()=>near(audit({...s,forceN:200},d).peak.use,2*audit(s,d).peak.use));
test('envelope contains sampled values and classifies intervals',()=>{
  for(const spread of [0,.05,.12,.25,.4])for(const r of study({...s,spread}).rows){
    assert.ok(r.full.peak.use+1e-8>=r.ends.peak.use);
    for(let i=0;i<601;i++){
      const rpm=540+i/5,x=response({...s,spread},r,rpm);
      assert.ok(x.use<=r.full.peak.use+1e-8);
      if(Math.abs(x.use-1)>1e-8)assert.equal(x.use>1,r.full.bands.some(([a,b])=>a<=rpm&&rpm<=b));
    }
  }
});
test('extreme limits',()=>{
  assert.equal(audit({...s,forceN:1},d).width,0);
  near(audit({...s,forceN:500},d).width,120);
});
for(const [k,x] of Object.entries({forceN:0,spread:NaN,primaryMM:-1,strokeMM:Infinity}))
  test('reject '+k,()=>assert.throws(()=>study({...s,[k]:x}),RangeError));
test('reject invalid speed and damping',()=>{
  assert.throws(()=>response(s,d,-1));assert.throws(()=>audit(s,{...d,damping:0}));
});
test('CLI round trip and failure',()=>{
  assert.deepEqual(JSON.parse(execFileSync(process.execPath,['src/cli.js'])),result);
  assert.equal(spawnSync(process.execPath,['src/cli.js','package.json']).status,1);
});
test('bundle controls and JSON',async()=>{
  const html=readFileSync('dist/index.html','utf8');
  const fields=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
  for(const [k,value] of Object.entries({pick:'baseline',spread:25,travel:6,force:100,cursor:540}))fields[k].value=value;
  let blob;
  runInNewContext(html.split('<script type="module">')[1].split('</script>')[0],{
    document:{getElementById:k=>fields[k],createElement:()=>({click(){}})},
    Blob,URL:{createObjectURL:b=>{blob=b;},revokeObjectURL(){}},setTimeout:f=>f()
  });
  const {message,pick,rows,save,cursor,speed,force}=fields;
  assert.match(message.textContent,/102.22%/);assert.match(rows.innerHTML,/541.58/);
  pick.value='optimal';pick.onchange();assert.match(message.textContent,/89.93%/);
  cursor.value=660;cursor.oninput();assert.match(speed.textContent,/660.0/);
  save.onclick();assert.equal(JSON.parse(await blob.text()).selected,14);
  force.value=180;force.oninput();assert.match(message.textContent,/Over limit/);
});
