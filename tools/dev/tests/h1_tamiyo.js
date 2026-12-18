// Tamiyo, Collector of Tales : les adversaires ne peuvent pas te faire défausser ni sacrifier (701.9, 701.21, 101.2) ; le coût reste possible.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p2';S.phase='main1';Z('p1','hand').length=0;0`);
  await h.add('Tamiyo, Collector of Tales','battlefield','p1');
  await h.add('Grizzly Bears','battlefield','p1');
  await h.add('Island','hand','p1');
  const r=await h.add('Mind Rot','hand','p2');
  h.js(`openCheck(Z('p2','hand').find(x=>x.card.name==='Mind Rot').card,'p2','cast',null,null,'${r}');pick.sel={'0':['P:p1']};doStack();0`);
  h.js(`resolveTop();0`);
  while(h.js(`!!pick`))h.js(`answer('yes')`);
  h.log('main p1 après Mind Rot adverse',h.js(`Z('p1','hand').map(e=>e.card.name).join(',')`));
  h.log(' (cimetière p1',h.js(`Z('p1','graveyard').length`)+')');
  const s=await h.add('Diabolic Edict','hand','p2');
  h.js(`openCheck(Z('p2','hand').find(x=>x.card.name==='Diabolic Edict').card,'p2','cast',null,null,'${s}');pick.sel={'0':['P:p1']};doStack();0`);
  h.js(`resolveTop();0`);
  while(h.js(`!!pick`))h.js(`answer('yes')`);
  h.log('champ p1 après Diabolic Edict',h.js(`S.perms.filter(p=>p.controller==='p1').map(p=>p.card.name).sort().join(',')`));
};
