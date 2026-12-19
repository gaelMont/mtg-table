// Night Soil : exiler deux cartes de créature d'un seul cimetière (118.3, 602.2) pour créer un Saproling
module.exports=async(W,h)=>{
  await h.js(`S.perms=[];S.stack=[];S.pending=[];for(const p of ['p1','p2'])for(const q of ['library','graveyard','hand'])Z(p,q).splice(0,Z(p,q).length);S.active='p1';S.phase='main1';0`);
  const ns=await h.add('Night Soil','battlefield','p1');await h.add('Forest','battlefield','p1');
  const a=await h.add('Grizzly Bears','graveyard','p1');const b=await h.add('Llanowar Elves','graveyard','p2');const c=await h.add('Giant Growth','graveyard','p1');
  const open=sel=>h.js(`openCheck(null,null,'ability','${ns}',0);pick.xs={0:${JSON.stringify(sel)}};render();pick.valid?'valide':'refusée'`);
  h.log('1 carte seulement',await open([a]));
  h.log('deux cimetières',await open([a,b]));
  h.log('un sort',await open([a,c]));
  const d=await h.add('Runeclaw Bear','graveyard','p1');
  h.log('deux créatures du même cimetière',await open([a,d]));
  await h.js(`doStack();resolveTop();0`);
  h.log('jetons',await h.js(`S.perms.filter(p=>p.card&&p.card.name==='Saproling').length`));
  h.log('cimetière p1',await h.js(`Z('p1','graveyard').map(e=>e.card.name).join(',')`));
  h.log('exil p1',await h.js(`Z('p1','exile').length`));
};
