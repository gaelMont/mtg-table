// Carnelian Orb of Dragonkind : le mana dépensé pour un sort de créature Dragon lui donne la célérité jusqu'à la fin du tour (106.12) ; pas pour un autre sort.
module.exports=async(W,h)=>{
  const run=async(name,nm)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.wsp={};['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p,z).length=0;P_(p).pool=[]});S.active='p1';S.phase='main1';0`);
    const o=await h.add('Carnelian Orb of Dragonkind','battlefield','p1');
    for(let i=0;i<6;i++)await h.add('Mountain','battlefield','p1');
    await h.add(name,'hand','p1');
    h.js(`render();0`);
    const mi=h.js(`manaAbs(R.X.objs['${o}']).map(x=>x.i)[0]`);
    h.js(`doManaAb('${o}',${mi});0`);
    const e=h.js(`Z('p1','hand').find(e=>e.card.name==='${name}')`);
    h.js(`openCheck(Z('p1','hand').find(e=>e.card.name==='${name}').card,'p1','cast',null,null,'${e.id}');render();doStack();0`);
    h.js(`resolveTop();0`);
    h.js(`render();0`);
    const hs=h.js(`(()=>{const p=S.perms.find(x=>x.card.name==='${name}');return p?(R.X.objs[p.uid].kws||[]).includes('Haste')||R.X.objs[p.uid].abilities.some(a=>a.name==='Haste'):'absent'})()`);
    h.log(nm,'célérité',hs);
  };
  await run('Shivan Dragon','Dragon');
  await run('Goblin Piker','Non Dragon');
};
