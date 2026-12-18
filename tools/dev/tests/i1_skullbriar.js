// Skullbriar : les marqueurs restent hors main et bibliothèque (122.2)
module.exports=async(W,h)=>{
  await h.js(`S.perms=[];S.stack=[];S.pending=[];S.players.forEach(p=>{for(const z of ['hand','graveyard','exile','library'])Z(p.id,z).length=0});0`);
  const mv=async(to)=>{const u=await h.js(`(()=>{const p=S.perms.find(x=>x.card.name.startsWith('Skullbriar'));return p.uid})()`);await h.js(`removePerm('${u}','${to}',compute(S).X);0`);};
  const ctr=()=>h.js(`(()=>{const p=S.perms.find(x=>x.card.name.startsWith('Skullbriar'));return p?JSON.stringify(p.counters):'absent'})()`);
  await h.add('Skullbriar, the Walking Grave','battlefield','p1');
  await h.js(`S.perms[0].counters['+1/+1']=3;0`);
  await mv('gy');
  h.log('au cimetière :',await h.js(`Z('p1','graveyard')[0].card.keptCtr?JSON.stringify(Z('p1','graveyard')[0].card.keptCtr):'rien'`));
  await h.js(`const e=takeCard(Z('p1','graveyard')[0].id);addPerm(e.e.card,'p1',{});0`);
  h.log('revenu sur le champ :',await ctr());
  await mv('exile');
  h.log('exil :',await h.js(`Z('p1','exile')[0].card.keptCtr?JSON.stringify(Z('p1','exile')[0].card.keptCtr):'rien'`));
  await h.js(`const e=takeCard(Z('p1','exile')[0].id);addPerm(e.e.card,'p1',{});0`);
  h.log('revenu de l\'exil :',await ctr());
  await mv('hand');
  await h.js(`const e=takeCard(Z('p1','hand')[0].id);addPerm(e.e.card,'p1',{});0`);
  h.log('via la main :',await ctr());
  // cimetière puis main : perdus
  await mv('gy');await h.js(`const e=takeCard(Z('p1','graveyard')[0].id);putCard('p1','hand',e.e);0`);
  await h.js(`const e=takeCard(Z('p1','hand')[0].id);addPerm(e.e.card,'p1',{});0`);
  h.log('cimetière puis main :',await ctr());
};
