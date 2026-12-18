// Tasha's Hideous Laughter : l'adversaire exile jusqu'à un total de valeur de mana 20 ou plus (digUntil mvTotal).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  h.js(`Z('p2','library').length=0;Z('p2','exile').length=0;0`);
  for(const n of ['Craterhoof Behemoth','Craterhoof Behemoth','Craterhoof Behemoth','Craterhoof Behemoth','Plains','Craterhoof Behemoth','Grizzly Bears','Colossal Dreadmaw','Sol Ring','Island','Island'])await h.add(n,'library','p2');
  const t=await h.add("Tasha's Hideous Laughter",'hand','p1');
  h.js(`openCheck(Z('p1','hand').find(x=>x.card.name==="Tasha's Hideous Laughter").card,'p1','cast',null,null,'${t}');doStack();0`);h.js(`resolveTop();0`);
  while(h.js(`!!pick`))h.js(`answer('yes')`);
  h.log('exil p2',h.js(`Z('p2','exile').map(e=>e.card.name+':'+e.card.mv).join(',')`));
  h.log('total MV',h.js(`Z('p2','exile').reduce((s,e)=>s+e.card.mv,0)`),'reste bib',h.js(`Z('p2','library').length`));
};
