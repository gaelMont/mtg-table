// Chandra, Dressed to Kill : +1 ajoute {R} et inflige 1 dégât à un joueur ciblé (au plus une cible) ; +1 exil du dessus, lançable si rouge.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p,z).length=0});S.active='p1';S.phase='main1';P_('p2').life=20;0`);
  const c=await h.add('Chandra, Dressed to Kill','battlefield','p1');
  const loy=()=>h.js(`S.perms.find(p=>p.uid==='${c}').counters.loyalty`);
  h.js(`openCheck(null,null,'ability','${c}',0);if(pick&&pick.sel)pick.sel={'0':['P:p2']};render();doStack();0`);
  h.js(`resolveTop();0`);
  h.log('réserve',h.js(`poolText('p1')`),'vie p2',h.js(`P_('p2').life`),'loyauté',loy());
  h.js(`S.perms.find(p=>p.uid==='${c}').counters.loyalty=3;S.stack=[];S.pending=[];0`);
  await h.add('Lightning Bolt','library','p1');
  h.js(`S.perms.find(p=>p.uid==='${c}').counters.activated=0;S.perms.find(p=>p.uid==='${c}').loyaltyTurn=null;0`);
  h.js(`openCheck(null,null,'ability','${c}',1);render();doStack();0`);
  h.js(`resolveTop();0`);
  while(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'yes')})`);}
  h.log('exil',h.js(`Z('p1','exile').map(e=>e.card.name).join()`),'loyauté',loy());
  h.log('lançable',h.js(`(()=>{const e=Z('p1','exile').find(e=>e.card.name==='Lightning Bolt');return e&&permission(e.card,e.id,'exile','p1')?'oui':'non'})()`));
};
