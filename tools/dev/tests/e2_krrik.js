// K'rrik : chaque {B} d'un coût (y compris hybride {B/G}) peut être payé avec 2 PV ; pas pour le générique ni les autres couleurs (107.4f, 119.4, 601.2h)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';P_('p1').life=20;P_('p2').life=20;0`);
  const pay=(cost)=>h.js(`(()=>{const r=payable('p1','${cost}',0,compute(S).X,'',  '',[]);return r.ok?'payable, '+(r.life||0)+' PV':'impossible ('+r.missing+')'})()`);
  h.log('sans K\'rrik {B}{B}',pay('{B}{B}'));
  await h.jsa(`const c=clone(await dbCard("K'rrik, Son of Yawgmoth"));cardToBattlefield({card:c,owner:'p1'},'p1');render();return 1`);
  h.log('avec K\'rrik {B}{B}',pay('{B}{B}'));
  h.log('{1}{B}',pay('{1}{B}'));
  h.log('{B/G}',pay('{B/G}'));
  h.log('{R/G}',pay('{R/G}'));
  h.log('{R}',pay('{R}'));
  h.js(`P_('p1').life=3;0`);
  h.log('3 PV, {B}{B}',pay('{B}{B}'));
  h.js(`P_('p1').life=20;0`);
  await h.add('Swamp','battlefield','p1');
  h.log('un Swamp, {B}{B}',pay('{B}{B}'));
  // lancer Dark Ritual sans mana : 2 PV payés
  h.js(`S.perms=S.perms.filter(p=>p.card.name!=='Swamp');0`);
  const dr=await h.add('Dark Ritual','hand','p1');
  h.js(`const l=locate('${dr}');openCheck(l.e.card,'p1','cast',null,null,'${dr}');doStack();0`);
  h.log('Dark Ritual sans mana : PV',h.js(`P_('p1').life`),'pile',h.js(`S.stack.map(x=>x.name).join(',')`));
};
