// Mycosynth Golem : les sorts de créature artefact que tu lances ont l'affinité pour les artefacts, cumulative avec la leur (702.41a, 702.41b).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';0`);
  const cost=async(n,pid='p1')=>{h.js(`pick=null;0`);const id=await h.add(n,'hand',pid);h.js(`openCheck(Z('${pid}','hand').find(x=>x.card.name===${JSON.stringify(n)}).card,'${pid}','cast',null,null,'${id}');0`);
    const r=h.js(`costOf(pick)`);h.js(`pick=null;Z('${pid}','hand').length=0;0`);return r;};
  await h.add('Sol Ring','battlefield','p1');await h.add('Mind Stone','battlefield','p1');
  h.log('Sans Golem, Myr Enforcer (artefact, 2 artefacts) :',await cost('Myr Enforcer'));
  h.log('Sans Golem, Ours (non artefact) :',await cost('Grizzly Bears'));
  await h.add('Mycosynth Golem','battlefield','p1');
  h.log('Golem en jeu, 3 artefacts : Myr Enforcer :',await cost('Myr Enforcer'));
  h.log('Golem en jeu : Ours :',await cost('Grizzly Bears'),'; Sol Ring :',await cost('Sol Ring'));
  h.log('Golem en jeu : Mycosynth Golem en main :',await cost('Mycosynth Golem'));
  h.log('Adversaire, Myr Enforcer :',await cost('Myr Enforcer','p2'));
};
