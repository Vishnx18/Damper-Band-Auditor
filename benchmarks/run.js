import {cpus} from 'node:os';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {study,response,catalog} from '../src/audit.js';
const s=JSON.parse(readFileSync('examples/study.json'));
const mode=process.argv[2];
if(!mode){
  const run=m=>JSON.parse(execFileSync(process.execPath,['benchmarks/run.js',m]));
  const exact=run('audit'),grid=run('grid');
  const rows=study(s).rows;
  console.log(JSON.stringify({node:process.version,cpu:cpus()[0].model,os:process.platform,exact,grid,
    misses:rows.filter(r=>r.ends.peak.use<=1&&r.full.peak.use>1).length,
    sensitivity:[0,.05,.1,.15,.2,.25,.3,.4].map(spread=>{
      const r=study({...s,spread});
      return [spread,r.optimal,r.baseline,r.rows[r.optimal].full.peak.use,r.rows[r.baseline].full.peak.use];
    })},null,2));
}else{
  const run=()=>{
    if(mode==='audit')return study(s).rows.map(r=>r.full.peak.use);
    return catalog.map(d=>{
      let peak=0;
      for(let i=0;i<=1200;i++)peak=Math.max(peak,response(s,d,540+i/10).use);
      return peak;
    });
  };
  let result;
  const ts=[];
  for(let i=-4;i<21;i++){
    const start=performance.now();result=run();
    if(i>=0)ts.push(performance.now()-start);
  }
  ts.sort((a,b)=>a-b);
  const rss=process.resourceUsage().maxRSS;
  console.log(JSON.stringify({warmup:4,trials:21,min_ms:ts[0],median_ms:ts[10],max_ms:ts[20],rssKiB:rss,
    winner:result.indexOf(Math.min(...result)),maxGap:Math.max(...study(s).rows.map((r,i)=>r.full.peak.use-result[i]))}));
}
