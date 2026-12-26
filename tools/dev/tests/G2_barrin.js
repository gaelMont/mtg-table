// Barrin, Tolarian Archmage : pioche à ta fin de tour si un permanent (jeton compris) est allé dans ta main depuis le champ de bataille.
module.exports=async(W,h)=>{
  const run=async(label,fn)=>{h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.combat=null;S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};Z('p1','hand').length=0;0`);
    await h.add('Barrin, Tolarian Archmage','battlefield','p1');await fn();
    h.js(`S.pending=[];S.phase='end';emit({type:'step',step:'end',player:'p1'},compute(S).X);pushPending();0`);const n=h.js(`S.stack.length`);h.js(`for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
    h.log(label,'déclenchements='+n,'main='+h.js(`Z('p1','hand').length`));};
  const out=async(pid,zone,extra='')=>{const u=await h.add('Grizzly Bears','battlefield',pid);h.js(`{${extra}removePerm('${u}','${zone}',compute(S).X);}0`);};
  await run('rien :',async()=>{});
  await run('au cimetière :',()=>out('p1','gy'));
  await run('en main adverse :',()=>out('p2','hand'));
  await run('en main :',()=>out('p1','hand'));
  await run('jeton en main :',()=>out('p1','hand',`S.perms[S.perms.length-1].card.token=true;`));
};
