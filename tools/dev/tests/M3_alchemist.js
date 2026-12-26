// Undead Alchemist : blessures de combat d'un Zombie remplacées par une meule (614.1) ; les créatures meulées sont exilées et donnent un Zombie.
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='combat';P_('p2').life=40;for(const z of ['library','graveyard','exile'])Z('p2',z).length=0;0`);
  const al=await h.add('Undead Alchemist','battlefield','p1'),be=await h.add('Grizzly Bears','battlefield','p1');
  for(const n of ['Grizzly Bears','Swamp','Grizzly Bears','Swamp','Swamp','Swamp'])await h.add(n,'library','p2');
  const hit=u=>h.js(`(()=>{const X=compute(S).X;dealDmg(srcOfObj(X.objs['${u}']),'P:p2',X.objs['${u}'].p,true,X);return 'PV '+P_('p2').life+' biblio '+Z('p2','library').length})()`);
  h.log('Zombie (4) :',hit(al));
  h.js(`let k=0;while(S.pending.length&&k++<9){pushPending();while(S.stack.length)resolveTop();}0`);
  h.log('cimetière p2 :',h.js(`Z('p2','graveyard').map(e=>e.card.name).join(',')`));h.log('exil p2 :',h.js(`Z('p2','exile').length`),'jetons Zombie :',h.js(`S.perms.filter(p=>p.card.token).length`));
  h.log('non-Zombie (2) :',hit(be));
};
