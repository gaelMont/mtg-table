// Thran Spider : toi et l'adversaire ciblé créez une Pierre de puissance engagée.
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.turn=5;0`);
  const s=await h.add('Thran Spider','battlefield','p1');
  h.log('déclenchées',h.js(`emit({type:'etb',uid:'${s}',obj:compute(S).X.objs['${s}']},compute(S).X);S.pending.length`));
  h.js(`pushPending();render();0`);
  h.log('question',h.js(`pick?pick.mode:'aucune'`),h.js(`S.stack.map(x=>x.name).join()`));
  h.js(`resolveTop();render();0`);
  h.log(h.js(`S.perms.filter(p=>p.card.name==='Powerstone').map(p=>p.controller+(p.tapped?' engagée':'')).join(', ')||'aucune'`));
};
