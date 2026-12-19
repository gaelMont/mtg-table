// New Perspectives : avec 7 cartes en main ou plus, on paie {0} au lieu du coût de cyclage (la défausse reste exigée).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  h.log('couverture', await h.jsa(`return (await dbCard('New Perspectives')).cov`));
  const sw=await h.add('Street Wraith','hand','p1');
  const lo=await h.add('Lonely Sandbar','hand','p1');
  await h.add('New Perspectives','battlefield','p1');
  const A=(id,pid)=>h.js(`(()=>{const c=locate(${JSON.stringify(id)}).e.card;const a=abilAlt(gZA(c)[0],'${pid}');return 'mana='+JSON.stringify(a.mana)+' extra='+(a.extra||[]).map(e=>e.kind).join('+')+(a._alt?' [{0}]':' [normal]')})()`);
  h.log('main de 2 cartes, Street Wraith', await A(sw,'p1'));
  for(let i=0;i<5;i++)await h.add('Forest','hand','p1');
  h.log('main de',await h.js(`Z('p1','hand').length`));
  h.log('7 cartes, Street Wraith (vie)', await A(sw,'p1'));
  h.log('7 cartes, Lonely Sandbar (mana)', await A(lo,'p1'));
  h.log('adversaire n\'en profite pas', await A(sw,'p2'));
  await h.js(`Z('p1','hand').splice(0,1);0`);
  h.log('6 cartes', await h.js(`Z('p1','hand').length`)+' '+await A(lo,'p1'));
};
