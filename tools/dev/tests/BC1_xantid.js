// Xantid Swarm : seul le joueur défenseur est empêché de lancer des sorts, et seulement après la résolution et jusqu'à la fin du tour (508.5, 101.2).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='attack';0`);
  const x=await h.add('Xantid Swarm','battlefield','p1');
  const b1=await h.add('Lightning Bolt','hand','p1'),b2=await h.add('Lightning Bolt','hand','p2');
  const can=(p,id)=>h.js(`(()=>{pick=null;S.players.forEach(q=>{});const e=Z('${p}','hand').find(e=>e.id==='${id}');openCheck(e.card,'${p}','cast',null,null,'${id}');R.X=compute(S).X;const L=timing(e.card,'${p}','cast').L||[];const r=L.some(l=>/Xantid Swarm/.test(l[1]))?'interdit':'permis';pick=null;return r;})()`);
  h.js(`for(const p of S.perms)p.sick=false;atkSel={'${x}':'p2'};declareAttackers(true);pushPending();0`);
  h.log('avant résolution : p2',can('p2',b2));
  h.js(`resolveTop();pushPending();0`);
  h.log('après : p2',can('p2',b2),'; p1',can('p1',b1));
  h.js(`S.perms=[];0`);
  h.log('Xantid parti : p2',can('p2',b2));
  h.js(`S.combat=null;S.stack=[];enterStep('cleanup');newTurn();0`);
  h.log('tour suivant : p2',can('p2',b2));
};
