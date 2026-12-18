// Enslave : on contrôle la créature enchantée ; à l'entretien, elle inflige 1 blessure à son propriétaire (108.3, 120.3)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];0`);
  const bear=await h.add('Grizzly Bears','battlefield','p2');
  const ens=await h.jsa(`const c=await dbCard('Enslave');const p=addPerm(clone(c),'p1');p.attachedTo=${JSON.stringify(bear)};return p.uid`);
  h.log('contrôleur',h.js(`compute(S).X.objs['${bear}'].controller`));
  const life=()=>h.js(`S.players.map(p=>p.id+':'+p.life).join(' ')`);
  h.log('vies',life());
  h.js(`S.active='p1';enterStep('upkeep');pushPending();0`);
  h.js(`while(S.stack.length)resolveTop();0`);
  h.log('après entretien de p1',life());
};
