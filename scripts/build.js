import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {catalog} from '../src/audit.js';
const read=f=>readFileSync(f,'utf8');
const options=catalog.map(({tune,damping},i)=>'<option value="'+i+'">#'+i+' · '+(tune*10).toFixed(1)+' Hz / '+Math.round(100*damping)+'%</option>').join('');
const modules=['audit','app'].map(n=>read('src/'+n+'.js').replace(/^import .*;$/gm,'').replace(/^export /gm,''));
const html=read('src/index.html').replace('/*style*/',()=>read('src/style.css')).replace('<!--options-->',options)
 .replace('/*script*/',()=>['const defaults='+read('examples/study.json').trim()+';',...modules].join('\n'));
mkdirSync('dist',{recursive:true});
writeFileSync('dist/index.html',html);
