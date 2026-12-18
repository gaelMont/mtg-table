// Archivist of Oghma : chaque fois qu'un adversaire cherche dans sa bibliothèque, gain de 1 PV et pioche (701.23, 603.2). Pas de déclenchement si c'est son propre contrôleur.
module.exports=async(W,h)=>{
  const cast=(name,pid)=>h.js(`const e=Z('${pid}','hand').find(x=>x.card.name===${JSON.stringify(name)});const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'${pid}',src:{...e,controller:'${pid}'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'${pid}',card:e.card,stackUid:uid});pushPending();resolveTop();while(pick){answer(pick.qs&&pick.qs[pick.i]&&pick.qs[pick.i].opts?[pick.qs[pick.i].opts[0][0]]:'yes');}pushPending();for(let i=0;i<6&&S.stack.length;i++){resolveTop();while(pick){answer(pick.qs&&pick.qs[pick.i]&&pick.qs[pick.i].opts?[pick.qs[pick.i].opts[0][0]]:'yes');}pushPending();}0`);
  const info=()=>h.js(`'PV p1='+P_('p1').life+' main p1='+Z('p1','hand').length`);
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p2';S.phase='main1';0`);
  await h.add('Archivist of Oghma','battlefield','p1');
  for(let i=0;i<3;i++)await h.add('Plains','library','p1');
  await h.add('Demonic Tutor','hand','p2');await h.add('Demonic Tutor','hand','p1');
  await h.add('Plains','library','p2');
  h.log('départ',await info());
  cast('Demonic Tutor','p2');h.log('A recherche adverse',await info());
  h.js(`S.active='p1';0`);
  cast('Demonic Tutor','p1');h.log('B recherche de p1 (pas de gain)',await info());
};
