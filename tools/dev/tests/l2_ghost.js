// Ghost of Ramirez DePietro : récupère une carte défaussée ou mise depuis une bibliothèque au cimetière CE tour (701.9, 701.17)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='combat';0`);
  const g=await h.add('Ghost of Ramirez DePietro','battlefield','p1');
  const d=await h.add('Shock','hand','p1');
  const m=await h.add('Giant Growth','library','p1');
  const o=await h.add('Opt','graveyard','p1');
  h.js(`S.pending=[];S.stack=[];0`);
  // défausse d'une carte et mill d'une autre
  h.js(`{const l=takeCard('${d}');moveEntry(l,'graveyard');discardEv('p1',l.e.card);}0`);
  h.js(`{const l=takeCard('${m}');moveEntry(l,'graveyard');}0`);
  const gy=()=>h.js(`Z('p1','graveyard').map(e=>e.card.name).sort().join(',')+' ; main '+Z('p1','hand').map(e=>e.card.name).sort().join(',')`);
  h.log('cimetière avant :',gy());
  const ok=u=>h.js(`legalAny('Z:'+Z('p1','graveyard').find(e=>e.card.name==='${u}').id,{zone:['graveyard'],discardedOrMilled:1},S.perms[0],compute(S).X).ok`);
  h.log('Shock défaillie légale',ok('Shock'),'Giant Growth (mill)',ok('Giant Growth'),'Opt (ancienne)',ok('Opt'));
  h.js(`{const X=compute(S).X;dmgBatch={};dealDmg(srcOfObj(X.objs['${g}']),'P:p2',2,true,X);flushBatch(X);}0`);
  const hit=async n=>{h.js(`{const X=compute(S).X;dmgBatch={};dealDmg(srcOfObj(X.objs['${g}']),'P:p2',2,true,X);flushBatch(X);}0`);
    h.js(`S.pending[0].sel=['Z:'+Z('p1','graveyard').concat(Z('p1','hand')).find(e=>e.card.name==='${n}').id];pushPending();resolveTop();0`);
    h.log('cible',n,': main',h.js(`Z('p1','hand').map(e=>e.card.name).sort().join(',')`),'; cimetière',h.js(`Z('p1','graveyard').map(e=>e.card.name).sort().join(',')`));};
  await hit('Opt');await hit('Shock');await hit('Giant Growth');
};
