// Darksteel Reactor : capacité déclenchée d'état à 20 marqueurs (603.8), redéclenchée après avoir été contrée.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.stTrig={};S.active='p1';S.phase='main1';0`);
  const r=await h.add('Darksteel Reactor');
  h.js(`S.perms.find(p=>p.uid==='${r}').counters={charge:19};render();0`);
  h.log('19 :',h.js(`S.pending.length+S.stack.length`));
  h.js(`S.perms.find(p=>p.uid==='${r}').counters.charge=20;applySBA0();render();0`);
  h.log('20 :',h.js(`S.pending.length+S.stack.length`));
  h.js(`applySBA0();0`);h.log('pas de doublon :',h.js(`S.pending.length+S.stack.length`));
  h.js(`if(S.pending.length)pushPending();counterObj(S.stack[S.stack.length-1].uid,null,"test");applySBA0();0`);
  h.log('après contre :',h.js(`S.pending.length+S.stack.length`));
  h.js(`if(S.pending.length)pushPending();resolveTop();0`);
  h.log('perdants :',h.js(`S.players.filter(q=>q.lost).map(q=>q.id).join(',')`));
};
