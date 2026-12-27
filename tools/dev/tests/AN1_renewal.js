// Enduring Renewal : pioche remplacée par la révélation (créature au cimetière, sinon pioche) et retour des créatures mortes.
module.exports=async(W,h)=>{
  let ans=null;const run=()=>{h.js(`pushPending();render();0`);for(let i=0;i<20&&(h.js(`S.stack.length`)||h.js(`!!pick`));i++){if(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);let v=q.opts?q.opts[0][0]:(q.a?q.a[0][0]:'yes');if(ans&&q.key.startsWith('su:'))v=ans;if(q.key.startsWith('su:'))h.log('  question :',q.q);h.js(`answer(${JSON.stringify(q.pickN?[v]:v)})`);}else h.js(`resolveTop();render();0`);}};
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';for(const z of ['hand','library','graveyard'])Z('p1',z).length=0;0`);
  await h.add('Enduring Renewal','battlefield','p1');
  for(const n of ['Island','Plains','Grizzly Bears'])await h.add(n,'library','p1');
  const st=()=>h.js(`['hand','graveyard','library'].map(z=>z+'='+Z('p1',z).map(e=>e.card.name).join('+')).join(' ')`);
  h.js(`drawP('p1',1);render();0`);h.log('A créature révélée :',st());
  h.js(`drawP('p1',2);render();0`);h.log('B deux non-créatures :',st());
  await h.add('Enduring Renewal','battlefield','p1');await h.add('Swamp','library','p1');
  h.js(`if(pick)pick=null;drawP('p1',1);render();0`);h.log('C deux Renewal, pas de boucle :',st());
  const b=await h.add('Grizzly Bears','battlefield','p1');
  h.js(`const X=compute(S).X;removePerm('${b}','gy',X);render();0`);run();h.log('D mort puis retour :',st());
  h.js(`Z('p1','library').length=0;drawP('p1',1);0`);h.log('E bibliothèque vide :',h.js(`!!S.players[0].drewEmpty`));
};
