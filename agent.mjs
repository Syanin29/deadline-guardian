// Deadline Guardian — personal agent for Fly.io Sprites (Hack-mas 2026).
// Runs ON a Sprite; reads GitHub through a Sprites connector gateway so the
// GitHub token never enters the Sprite. Locally (no gateway env) it runs in
// dry-run with fixture data and says so — it never fakes a live result.
import http from 'node:http'; import fs from 'node:fs';
const GATEWAY=process.env.CONNECTOR_GATEWAY_BASE_URL||''; // e.g. from `sprite-env connectors find github`
export async function github(path){
  if(!GATEWAY) return null;
  const r=await fetch(GATEWAY.replace(/\/$/,'')+path,{headers:{accept:'application/vnd.github+json'}});
  if(!r.ok) throw new Error('gateway '+r.status); return r.json();
}
export function digest(deadlines,now=new Date()){
  return deadlines.map(d=>({...d,days:Math.ceil((new Date(d.at)-now)/864e5)}))
    .sort((a,b)=>a.days-b.days)
    .map(d=>`${d.days<0?'OVERDUE':d.days+'d left'} · ${d.name} · ${d.at} · prize ${d.prize}`);
}
export function secretAudit(env=process.env){
  const suspicious=Object.keys(env).filter(k=>/token|secret|password|api[_-]?key/i.test(k));
  return {keysVisibleToAgent:suspicious, verdict:suspicious.length?'FAIL: secret in sprite env':'PASS: no provider secret in sprite env'};
}
if(import.meta.url===`file://${process.argv[1]}`){
  const deadlines=JSON.parse(fs.readFileSync(new URL('./deadlines.json',import.meta.url)));
  const issues=await github('/repos/Syanin29/warungvoice/issues?state=open').catch(e=>({error:String(e)}));
  const out={agent:'Deadline Guardian',mode:GATEWAY?'live via Sprites connector':'dry-run fixture (no gateway env)',
    secretAudit:secretAudit(),digest:digest(deadlines),github:issues??'not called in dry-run'};
  if(process.argv.includes('--serve')){
    http.createServer((req,res)=>{res.writeHead(200,{'content-type':'application/json'});res.end(JSON.stringify(out,null,1));})
      .listen(process.env.PORT||8080,()=>console.log('serving digest'));
  } else console.log(JSON.stringify(out,null,1));
}
