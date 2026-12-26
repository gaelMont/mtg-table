// « you may pay N life. If you don't, it enters tapped » (614.1c, 614.12) : terrain joué depuis la main ou mis sur le champ de bataille.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];pick=null;S.players.forEach(p=>{Z(p.id,'hand').length=0;p.life=40;});S.active='p1';S.phase='main1';S.landsPlayed=0;0`);
  const etat=n=>h.log(n,'|',h.js(`S.perms.map(p=>p.card.name+(p.tapped?' engagé':' dégagé')).join(',')`),'| PV',h.js(`P_('p1').life`));
  const jouer=async(n,face,rep)=>{reset();const id=await h.add(n,'hand','p1');
    h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${id}').card,'p1','land',null,null,'${id}'${face?',1':''});doStack();0`);
    h.log(' question',h.js(`pick?.qs?.[0]?.key||'aucune'`));if(h.js(`!!pick`))h.js(`answer('${rep}')`);etat(n+' '+rep);};
  for(const n of ['Blood Crypt','Breeding Pool','Godless Shrine','Hallowed Fountain','Overgrown Tomb','Sacred Foundry','Steam Vents','Stomping Ground','Temple Garden','Watery Grave']){await jouer(n,0,'y');}
  await jouer('Hallowed Fountain',0,'n');
  await jouer("Agadeem's Awakening",1,'y');
  reset();const e=await h.add('Hallowed Fountain','library','p1');
  h.js(`moveEntry(takeCard('${e}'),'battlefield','p1',{});render();0`);h.log(' question',h.js(`pick?.qs?.[0]?.key||'aucune'`));h.js(`answer('y')`);etat('recherche');
};
