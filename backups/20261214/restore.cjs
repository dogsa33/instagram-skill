// Node.js 18+ and Python 3.10+. No external packages.
const fs=require('node:fs'), c=require('node:crypto'), path=require('node:path');
const {spawnSync}=require('node:child_process');
const base=__dirname;
const [keyPath,destination,option]=process.argv.slice(2);
if(!keyPath||!destination) throw Error('Usage: node restore.cjs KEY NEW_FOLDER [--verify-only]');
const dest=path.resolve(destination);
if(fs.existsSync(dest)) throw Error('Choose a new destination');
const key=fs.readFileSync(keyPath);
if(key.length!==32)throw Error('Invalid key file');
const m=JSON.parse(fs.readFileSync(path.join(base,'parts.json'),'utf8'));
const parent=path.dirname(dest);
fs.mkdirSync(parent,{recursive:true});
const tmp=fs.mkdtempSync(path.join(parent,'.goldbread-'));
const zip=path.join(tmp,'snapshot.zip');
try{
 const whole=c.createHash('sha256');
 for(const p of m.parts){
  if(!/^data-\d{4}\.bin$/.test(p.name))throw Error('Invalid filename');
  const b=fs.readFileSync(path.join(base,p.name));
  if(b.length!==p.size||c.createHash('sha256').update(b).digest('hex')!==p.sha256)throw Error('Damaged part '+p.name);
  const d=c.createDecipheriv('aes-256-gcm',key,b.subarray(0,12));
  d.setAuthTag(b.subarray(-16));
  const body=Buffer.concat([d.update(b.subarray(12,-16)),d.final()]);
  whole.update(body);
  fs.appendFileSync(zip,body,{mode:0o600});
 }
 if(whole.digest('hex')!==m.sha256)throw Error('Archive checksum mismatch');
 const result=spawnSync(process.platform==='win32'?'python':'python3',[path.join(base,'extract.py'),zip,dest,...(option==='--verify-only'?[option]:[])],{stdio:'inherit'});
 if(result.error)throw result.error;
 process.exitCode=result.status??1;
} finally {
 if(fs.existsSync(zip))fs.unlinkSync(zip);
 fs.rmdirSync(tmp);
}
