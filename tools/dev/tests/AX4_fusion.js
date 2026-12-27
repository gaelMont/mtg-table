// Fusion à trois voies des JSON non régénérés (tools/dev/jsonmerge.py) : les ajouts des deux branches sont gardés, un vrai conflit échoue.
const {execSync}=require('child_process');const fs=require('fs'),os=require('os'),path=require('path');
module.exports=async(W,h)=>{
  const tool=path.resolve(__dirname,'../jsonmerge.py');
  const essai=(base,ours,theirs)=>{const d=fs.mkdtempSync(path.join(os.tmpdir(),'fus-'));const sh=c=>execSync(c,{cwd:d,stdio:'pipe'}).toString();
    const w=o=>fs.writeFileSync(path.join(d,'tokens.json'),JSON.stringify(o));
    const commit=m=>sh(`git add -A && git -c user.name=t -c user.email=t@t commit -qm ${m}`);
    sh('git init -q -b main');w(base);commit('base');sh('git checkout -qb b');w(theirs);commit('b');sh('git checkout -q main');w(ours);commit('a');
    try{sh('git -c user.name=t -c user.email=t@t merge -q b');}catch(e){}
    let r;try{sh(`python3 ${tool} tokens.json`);r=fs.readFileSync(path.join(d,'tokens.json'),'utf8');}catch(e){r='échec : '+e.stdout.toString().trim();}
    fs.rmSync(d,{recursive:true,force:true});return r;};
  const b={x:{sub:['A']}};
  h.log(essai(b,{x:{sub:['A']},y:1},{x:{sub:['A','Pirate']},z:2}));
  h.log(essai(b,{x:{sub:['B']}},{x:{sub:['C']}}));
};
