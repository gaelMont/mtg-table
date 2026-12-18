// Boromir, Warden of the Tower : ne contre que les sorts adverses lancés sans mana dépensé (601.2h).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p2';S.phase='main1';0`);
  await h.add('Boromir, Warden of the Tower','battlefield','p1');
  const cast=async(n,spent,pid)=>{h.js(`S.stack=[]`);return h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',card:c,controller:'${pid}',owner:'${pid}',params:{},manaSpentN:${spent}});const so=S.stack[S.stack.length-1];emit({type:'cast',player:'${pid}',card:c,stackUid:so.uid,manaSpent:${spent}});pushPending();return S.stack.length`);};
  h.log('adversaire, sort payé : pile',await cast('Lightning Bolt',1,'p2'));
  h.log('adversaire, sort gratuit : pile',await cast('Lightning Bolt',0,'p2'));
  h.js(`resolveTop();0`);h.log(' après résolution : pile',h.js(`S.stack.length`),'cimetière p2',h.js(`Z('p2','graveyard').map(e=>e.card.name).join(',')`));
  h.log('propre sort gratuit : pile',await cast('Lightning Bolt',0,'p1'));
};
