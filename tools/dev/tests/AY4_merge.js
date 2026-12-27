// merge.sh + jsonmerge.py sur de vraies branches jetables (dépôt temporaire sous tmp/) qui modifient tokens.json.
const fs=require('fs'),path=require('path'),cp=require('child_process');
module.exports=async(W,h)=>{
  const root=path.resolve(__dirname,'../../..'),d=path.join(root,'tmp/ay4merge');fs.rmSync(d,{recursive:true,force:true});
  for(const x of ['tools/dev/tests','tools/lab','www/db'])fs.mkdirSync(path.join(d,x),{recursive:true});
  for(const f of ['merge.sh','jsonmerge.py'])fs.copyFileSync(path.join(root,'tools/dev',f),path.join(d,'tools/dev',f));
  /* seuls la fusion et jsonmerge sont sous test : apply_cards et dk.sh js sont neutralisés */
  const put=(f,t)=>fs.writeFileSync(path.join(d,f),t);put('tools/dev/apply_cards.py','');put('tools/dev/dk.sh','true\n');put('tools/lab/index.html','x\n');
  const env={...process.env,GIT_AUTHOR_NAME:'t',GIT_AUTHOR_EMAIL:'t@t',GIT_COMMITTER_NAME:'t',GIT_COMMITTER_EMAIL:'t@t'};
  const run=(c,...a)=>cp.spawnSync(c,a,{cwd:d,env,encoding:'utf8'}),git=(...a)=>run('git',...a);
  const tk=o=>put('www/db/tokens.json',JSON.stringify(o));
  const base={'tk:a':{p:1,t:1},'tk:b':{p:2,t:2},'tk:c':{p:3,t:3}};
  git('init','-q','-b','main');tk(base);git('add','-A');git('commit','-qm','base');
  const br=(n,o)=>{git('checkout','-q','-b',n,'main');tk(o);git('commit','-qam',n);};
  br('x',{'tk:a':{p:7,t:1},'tk:b':base['tk:b'],'tk:x':{p:1}});
  br('y',{'tk:a':{p:1,t:8},'tk:b':{p:2,t:9},'tk:c':base['tk:c'],'tk:y':{p:1}});
  br('z',{...base,'tk:a':{p:5,t:1}});
  const merge=b=>{const r=run('bash','tools/dev/merge.sh',b);return `code ${r.status} : ${r.stdout.trim().replace(/\n/g,' | ')}`;};
  git('checkout','-q','-b','m','x');
  h.log('y',merge('y'));h.log(fs.readFileSync(path.join(d,'www/db/tokens.json'),'utf8'));
  h.log('z',merge('z'));git('merge','--abort');
  put('www/db/tokens.json','{}');h.log('arbre modifié',merge('z'));git('checkout','-q','--','.');
  h.log('branche inconnue',merge('nulle'));
  fs.rmSync(d,{recursive:true,force:true});
};
