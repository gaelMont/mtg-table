// The Royal Scions : -8 pioche quatre cartes, puis capacité réflexive (dégâts = cartes en main).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const u=await h.add('The Royal Scions','battlefield','p1');
  h.js(`S.perms.find(p=>p.uid==='${u}').counters.loyalty=9;Z('p1','hand').length=0;Z('p1','library').length=0;0`);
  for(let i=0;i<6;i++)await h.add('Plains','library','p1');
  h.js(`openCheck(null,null,'ability','${u}',2);render();doStack();0`);
  h.js(`resolveTop();0`);
  h.log('main',h.js(`Z('p1','hand').length`),'en attente',h.js(`S.pending.length`),'loyauté',h.js(`S.perms.find(p=>p.uid==='${u}').counters.loyalty`));
  h.js(`pushPending();resolveTop();0`);
  h.log('dégâts réflexifs',h.js(`((S.log||[]).slice(-1)[0].match(/inflige (\\d+)/)||[])[1]`));
  h.log('moins de 4 cartes : pas de réflexive');
  h.js(`S.pending=[];Z('p1','library').length=0;S.perms.push&&0;0`);
  const u2=await h.add('The Royal Scions','battlefield','p1');
  h.js(`S.perms.find(p=>p.uid==='${u2}').counters.loyalty=9;Z('p1','hand').length=0;0`);
  for(let i=0;i<3;i++)await h.add('Plains','library','p1');
  h.js(`openCheck(null,null,'ability','${u2}',2);render();doStack();0`);
  h.js(`resolveTop();0`);
  h.log('main',h.js(`Z('p1','hand').length`),'en attente',h.js(`S.pending.length`));
};
