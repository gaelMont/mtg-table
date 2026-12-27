// Hall of the Bandit Lord : 3 PV, célérité sans limite de durée pour le sort de créature payé avec ce mana ; 119.4.
module.exports=async(W,h)=>{
  const run=async(name,life)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.wsp={};S.mpool={};['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p,z).length=0;});P_('p1').life=${life};S.active='p1';S.phase='main1';0`);
    const o=await h.add('Hall of the Bandit Lord','battlefield','p1');
    h.js(`S.perms.find(p=>p.uid==='${o}').tapped=false;0`);
    for(let i=0;i<6;i++)await h.add('Mountain','battlefield','p1');
    const id=await h.add(name,'hand','p1');
    h.js(`render();0`);
    h.js(`doManaAb('${o}',manaAbs(R.X.objs['${o}'])[0].i);0`);
    h.log(name,'PV',h.js(`P_('p1').life`),'engagé',h.js(`!!S.perms.find(p=>p.uid==='${o}').tapped`));
    if(life<3)return;
    h.js(`const e=Z('p1','hand').find(x=>x.id==='${id}');openCheck(e.card,'p1','cast',null,null,e.id);0`);
    h.js(`render();doStack();resolveTop();render();0`);
    const hs=()=>h.js(`(()=>{const p=S.perms.find(x=>x.card.name==='${name}');return p?R.X.objs[p.uid].abilities.some(a=>a.name==='Haste'):'absent'})()`);
    h.log(' célérité',hs(),'durées',h.js(`S.effects.map(e=>e.duration).join(',')||'aucune'`));
  };
  await run('Goblin Piker',20);
  await run('Ornithopter',20);
  await run('Mind Stone',20);
  await run('Goblin Piker',2);
};
