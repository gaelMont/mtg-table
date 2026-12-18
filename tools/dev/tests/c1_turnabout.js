// Turnabout : type choisi (artefact, creature, terrain), puis engager tout ce qui est degage OU degager tout ce qui est engage chez le joueur cible (choix a la resolution).
module.exports=async(W,h)=>{
  const st=(pl)=>h.js(`S.perms.filter(q=>q.controller==='${pl}').map(q=>q.card.name+(q.tapped?'(T)':'')).sort().join(',')`);
  const cast=async(type,mode)=>{h.js(`S.stack=[];S.active='p1';S.phase='main1';0`);
    await h.jsa(`const c=clone(await dbCard('Turnabout'));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',src:{card:c,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:['P:p2'],targets2:[]}],params:{},forced:false,thisAb:null});return 1`);
    for(let i=0;i<3&&h.js(`S.stack.length`);i++){h.js(`resolveTop();0`);
      while(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);const k=q.key;h.js(k.startsWith('cp:')&&q.a&&q.a[0][0]==='Artifact'?`answer('${type}')`:k.startsWith('cp:')&&q.a&&q.a[0][0]==='tap'?`answer('${mode}')`:`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:q.a?q.a[0][0]:'yes')})`);}}};
  h.js(`S.perms=[];S.stack=[];0`);
  await h.add('Grizzly Bears','battlefield','p2');await h.add('Hill Giant','battlefield','p2');await h.add('Sol Ring','battlefield','p2');await h.add('Forest','battlefield','p2');await h.add('Forest','battlefield','p1');
  h.js(`S.perms.filter(q=>q.card.name==='Hill Giant').forEach(q=>q.tapped=true);0`);
  h.log('depart p2',await st('p2'));
  await cast('Creature','tap');h.log('A creatures + engager',await st('p2'),'| p1',await st('p1'));
  await cast('Creature','untap');h.log('B creatures + degager',await st('p2'));
  await cast('Land','tap');h.log('C terrains + engager',await st('p2'),'| p1',await st('p1'));
};
