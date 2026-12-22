import {readFileSync} from 'node:fs';
import {study} from './audit.js';
try{
  console.log(JSON.stringify(study(JSON.parse(readFileSync(process.argv[2]??'examples/study.json','utf8')))));
}catch(e){console.error(JSON.stringify({error:e.message}));process.exitCode=1;}
