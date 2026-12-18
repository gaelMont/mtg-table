// Alms Collector : si un adversaire devait piocher deux cartes ou plus, vous piochez chacun une carte (614.1a) ; pas pour une carte, ni pour son propre contrôleur.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;0`);
  for(let i=0;i<8;i++){await h.add('Island','library','p1');await h.add('Island','library','p2');}
  await h.add('Alms Collector','battlefield','p1');
  const hand=p=>h.js(`Z('${p}','hand').length`);
  const dr=(p,n)=>h.js(`drawP('${p}',${n})`);
  const t=async(p,n)=>{const a1=await hand('p1'),a2=await hand('p2');await dr(p,n);h.log(' '+p+' pioche '+n+' : p1 +'+((await hand('p1'))-a1)+', p2 +'+((await hand('p2'))-a2));};
  await t('p2',3);
  await t('p2',1);
  await t('p1',2);
  h.js(`S.perms=S.perms.filter(x=>x.card.name!=='Alms Collector');0`);
  await t('p2',3);
};
