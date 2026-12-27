// Wild Magic Surge : détruit un permanent adverse, son contrôleur révèle jusqu'à une carte de permanent partageant un type.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';S.players.forEach(p=>Z(p.id,'library').length=0);0`);
  const b=await h.add('Grizzly Bears','battlefield','p2');
  await h.add('Colossal Dreadmaw','library','p2');await h.add('Plains','library','p2');await h.add('Lightning Bolt','library','p2');
  h.log('biblio :',h.js(`Z('p2','library').map(e=>e.card.name).join(',')`));
  await h.add('Mountain');await h.add('Mountain');const u=await h.add('Wild Magic Surge','hand','p1');
  h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${u}').card,'p1','cast',null,null,'${u}');pick.sel={'0':['${b}']};render();doStack();resolveTop();0`);
  h.log('champ :',h.js(`S.perms.filter(p=>p.controller==='p2').map(p=>p.card.name+' ('+p.controller+')').join(',')`));
  h.log('cimetière p2 :',h.js(`Z('p2','graveyard').map(e=>e.card.name).join(',')`),'| biblio p2 :',h.js(`Z('p2','library').map(e=>e.card.name).sort().join(',')`));
};
