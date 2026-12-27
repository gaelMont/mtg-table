// Arachne : regarder la main d'un adversaire puis choisir un type non-créature ; ces sorts coûtent {1} de plus à tous (614.12, 601.2f)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';S.players.forEach(p=>Z(p.id,'hand').length=0);0`);
  await h.add('Lightning Bolt','hand','p2');
  const cost=async(n,pid)=>{h.js(`pick=null;0`);const id=await h.add(n,'hand',pid);h.js(`openCheck(Z('${pid}','hand').find(x=>x.id==='${id}').card,'${pid}','cast',null,null,'${id}');0`);
    const r=h.js(`costOf(pick)`);h.js(`pick=null;Z('${pid}','hand').pop();0`);return r;};
  const a=await h.add('Arachne, Psionic Weaver','battlefield','p1');
  h.js(`pick=null;enterWithChoices(S.perms.find(x=>x.uid==='${a}'),compute(S).X);0`);
  if(h.js(`pick.qs[0].key`)==='cpl'){h.log('choix de l\'adversaire demandé');h.js(`pick.done({cpl:'p2'});0`);}
  h.log('main montrée :',h.js(`/Lightning Bolt/.test(pick.qs[0].q)`));
  h.log('types proposés :',h.js(`pick.qs[0].a.map(x=>x[0]).join(',')`));
  h.js(`pick.done({ctp:'Instant'});pick=null;render();0`);
  h.log('Éclair p2 :',await cost('Lightning Bolt','p2'),'; Éclair p1 :',await cost('Lightning Bolt','p1'),'; Ours :',await cost('Grizzly Bears','p2'));
};
