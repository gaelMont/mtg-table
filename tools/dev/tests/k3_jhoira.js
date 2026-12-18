// Jhoira of the Ghitu : exiler une carte non-terrain de la main, 4 marqueurs temps, suspension acquise si absente (702.62a).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p,z).length=0});S.active='p1';S.phase='main1';0`);
  const j=await h.add('Jhoira of the Ghitu','battlefield','p1');
  await h.add('Mountain','battlefield','p1');await h.add('Mountain','battlefield','p1');
  await h.add('Hill Giant','hand','p1');await h.add('Rift Bolt','hand','p1');await h.add('Mountain','hand','p1');
  const act=async n=>{
    h.js(`openCheck(null,null,'ability','${j}',0);pick.xs=[[Z('p1','hand').find(x=>x.card.name==='${n}').id]];render();doStack();0`);
    h.js(`resolveTop();0`);
    h.log(n,': exil',h.js(`Z('p1','exile').filter(e=>e.card.name==='${n}').map(e=>'temps '+(e.time||0)+(e.suspended?' suspendue':'')+(e.grantWay?' (suspension acquise)':' (suspension native)')).join()`),'main',h.js(`Z('p1','hand').length`));
  };
  await act('Hill Giant');
  h.js(`S.perms.forEach(p=>p.tapped=false);S.stack=[];0`);
  await h.add('Mountain','battlefield','p1');await h.add('Mountain','battlefield','p1');
  await act('Rift Bolt');
  h.log('terrain en main non exilable',h.js(`Z('p1','hand').filter(e=>e.card.types.includes('Land')).length`));
  // l'entretien retire un marqueur du Hill Giant
  h.js(`S.active='p1';0`);
  h.log('à venir',h.js(`timeItems('p1').map(x=>x[1]+':'+x[2]).join(' ; ')`));
};
