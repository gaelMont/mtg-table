// « Partner with X » (702.124j) : à l'arrivée, le joueur ciblé peut mettre X de sa bibliothèque dans sa main.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';0`);
  await h.add('Kamber, the Plunderer','library','p1');await h.add('Plains','library','p1');
  const hand=()=>h.js(`Z('p1','hand').map(e=>e.card.name).join(',')||'(vide)'`);
  h.log('main avant :',hand());
  const L=await h.add('Laurine, the Diversion','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Laurine, the Diversion');takeCard(e.id);const p=addPerm(clone(e.card),'p1');emit({type:'etb',uid:p.uid});pushPending();0`);
  h.log('pile :',h.js(`S.stack.length`),'declencheur(s)');
  h.js(`S.stack[S.stack.length-1].units[0].targets=['P:p1'];0`);
  h.js(`resolveTop({});0`);
  for(let i=0;i<3&&h.js(`!!pick`);i++){const q=h.js(`pick.qs[pick.i].key`);h.log(' question',q.split(':')[0]);h.js(q==='may'?`answer('yes')`:`answer([pick.qs[pick.i].opts[0][0]])`);}
  h.log('main apres :',hand());
};
