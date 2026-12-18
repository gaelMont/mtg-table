// Umori, the Collector : choix d'un type de carte à l'arrivée (y compris Land, Battle), sorts de ce type moins chers de {1} (614.12, 601.2f)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';0`);
  const cost=async(n,pid='p1')=>{h.js(`pick=null;0`);const id=await h.add(n,'hand',pid);h.js(`openCheck(Z('${pid}','hand').find(x=>x.card.name===${JSON.stringify(n)}).card,'${pid}','cast',null,null,'${id}');0`);
    const r=h.js(`costOf(pick)`);h.js(`pick=null;Z('${pid}','hand').length=0;0`);return r;};
  h.log('sans Clé :',await cost('Grizzly Bears'));
  const key=await h.add('Umori, the Collector','battlefield','p1');
  h.js(`pick=null;enterWithChoices(S.perms.find(x=>x.uid==='${key}'),compute(S).X);0`);
  h.log('choix posé à l\'arrivée :',h.js(`pick?pick.qs[0].a.map(x=>x[0]).join(','):'aucun'`));
  h.js(`pick.qs[0].i=0;pick.A.ctp='Creature';pick.done(pick.A);pick=null;render();0`);
  h.log('type retenu :',h.js(`S.perms.find(x=>x.uid==='${key}').params.chosenCardType`));
  h.log('Creature, Ours :',await cost('Grizzly Bears'),'; Wrath of God :',await cost('Wrath of God'),'; Éclair :',await cost('Lightning Bolt'));
  h.log('Ours adverse :',await cost('Grizzly Bears','p2'));
  h.js(`S.perms.find(x=>x.uid==='${key}').params.chosenCardType='Sorcery';render();0`);
  h.log('Sorcery, Ours :',await cost('Grizzly Bears'),'; Wrath of God :',await cost('Wrath of God'));
};
