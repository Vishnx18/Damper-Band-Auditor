import {study,response} from './audit.js';
const el=id=>document.getElementById(id);
const num=id=>Number(el(id).value);
const pct=v=>(100*v).toFixed(2)+'%';
const bands=r=>r.bands.map(b=>b.map(x=>x.toFixed(2)).join('–')).join(', ')||'None';
let data,item;
function draw(){
  const s=data.inputs,r=num('cursor'),d=item;
  const hit=response(s,d,r),end=response(s,d,r,true);
  el('speed').textContent=r.toFixed(1)+' RPM';
  el('chart').innerHTML=[['Primary',hit.primary,s.primaryMM],['Stroke',hit.stroke,s.strokeMM]].map(([name,v,max])=>
    name+'<strong>'+v.toFixed(3)+' / '+max+' mm</strong><i><div style="width:'+Math.min(100,100*v/max)+'%;background:'+(v>max?'#ac4e19':'#008775')+'"></div></i>').join('');
  el('compare').innerHTML=[['Stiffness / nominal',hit.stiffness.toFixed(5)],['Full usage',pct(hit.use)],['Endpoint usage',pct(end.use)]].map(([k,v])=>'<div>'+k+'<strong>'+v+'</strong></div>').join('');
  const yMax=Math.ceil(Math.max(1.1,d.full.peak.use*1.08)*4)/4;
  const X=f=>50+(f-540)*4.375,Y=u=>220-200*u/yMax;
  let svg='';
  for(let j=0;j<=4;j++){
    const y=Y(j*yMax/4),f=540+30*j;
    svg+='<path stroke="#395267" d="M50 '+y+'H575"/><text x="40" y="'+(y+5)+'" text-anchor="end">'+Math.round(25*j*yMax)+'</text><text x="'+X(f)+'" y="244" text-anchor="middle">'+f+'</text>';
  }
  for(const [l,h] of d.full.bands)svg+='<rect fill="#ff924b" opacity=".18" x="'+X(l)+'" width="'+(X(h)-X(l))+'" y="20" height="200"/>';
  svg+='<path stroke="#bbccda" stroke-dasharray="3 4" d="M50 '+Y(1)+'H575"/>';
  for(const e of [true,false]){
    const points=Array.from({length:481},(_,i)=>540+i/4).concat((e?d.ends:d.full).peak.rpm).sort((a,b)=>a-b);
    svg+='<polyline fill="none" stroke-width="3" '+(e?'stroke="#ffab68" stroke-dasharray="7 5"':'stroke="#62efcc"')+' points="'+points.map(f=>X(f)+','+Y(response(s,d,f,e).use).toFixed(3)).join(' ')+'"/>';
  }
  el('plot').innerHTML='<g fill="#cadce7" font-size="14">'+svg+'<path stroke="white" d="M'+X(r)+' 20V220"/><circle cx="'+X(r)+'" cy="'+Y(hit.use)+'" r="5" fill="#62efcc"/></g>';
}
function refresh(){
  try{
    const s={...defaults,spread:num('spread')/100,forceN:num('force'),strokeMM:num('travel')};
    el('spreadOut').textContent='±'+num('spread')+'%';el('forceOut').textContent=s.forceN+' N';el('travelOut').textContent=s.strokeMM+' mm';
    data=study(s);
    const key=el('pick').value;
    item=data.rows[key==='optimal'||key==='baseline'?data[key]:Number(key)];
    el('title').textContent='#'+item.id+' · '+(item.tune*10).toFixed(1)+' Hz · '+Math.round(item.damping*100)+'% damping';
    const a=item.full.peak;
    el('message').textContent=(a.use>1?'Over limit':'Within limits')+' · '+pct(a.use)+' peak · '+a.limit+' at '+a.rpm.toFixed(2)+' RPM · '+data.rows.filter(d=>d.full.peak.use<=1).length+' of 36 pass';
    el('message').className=a.use>1?'warn':'';
    el('rows').innerHTML=[['Continuous',data.optimal],['Endpoints',data.baseline],['Selected',item.id]].map(([name,id])=>{
      const d=data.rows[id];
      return '<tr><td>'+name+'</td><td>'+id+'</td><td>'+pct(d.ends.peak.use)+'</td><td>'+pct(d.full.peak.use)+'</td><td>'+bands(d.full)+'</td></tr>';
    }).join('');
    draw();el('save').disabled=false;
  }catch(e){el('message').textContent=e.message;el('save').disabled=true;}
}
for(const id of ['spread','force','travel'])el(id).oninput=refresh;
el('pick').onchange=refresh;el('cursor').oninput=draw;
el('save').onclick=()=>{
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([JSON.stringify({...data,selected:item.id,cursor:response(data.inputs,item,num('cursor'))})],{type:'application/json'}));
  link.download='damper-audit.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000);
};
refresh();
