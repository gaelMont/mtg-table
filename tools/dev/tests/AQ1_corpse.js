// Corpse Explosion : coût supplémentaire (exil d'une carte de créature), blessures = force de la carte exilée.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const big=await h.add('Colossal Dreadmaw'),bear=await h.add('Grizzly Bears','battlefield','p2');
  for(const l of ['Swamp','Mountain','Swamp'])await h.add(l);
  h.js(`Z('p1','graveyard').length=0;0`);const g=await h.add('Grizzly Bears','graveyard','p1');
  const c=await h.add('Corpse Explosion','hand','p1');
  h.js(`const c=Z('p1','hand').find(e=>e.id==='${c}').card;openCheck(c,'p1','cast',null,null,'${c}');pick.xs={0:['${g}']};render();doStack();0`);
  h.log('exil',h.js(`Z('p1','exile').map(e=>e.card.name).join(',')`),'pile',h.js('S.stack.length'));
  h.js(`resolveTop();0`);
  h.log('ours',h.js(`S.perms.some(p=>p.uid==='${bear}')`),'blessures',h.js(`S.perms.find(p=>p.uid==='${big}')?.damage||0`));
};
