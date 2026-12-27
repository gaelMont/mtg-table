// Contamination, Damping Sphere, Mana Reflection : le joueur choisit l'ordre des remplacements (616.1)
module.exports=async(W,h)=>{
  const reset=async(...aura)=>{h.js(`S.perms=[];S.stack=[];S.pending=[];S.mpool={};S.manaChoice=null;S.active='p1';S.phase='main1';pick=null;0`);for(const n of aura)await h.add(n,'battlefield',n==='Mana Reflection'?'p1':'p2');};
  const tap=(u,k)=>{h.js(`render();{const o=compute(S).X.objs['${u}'];doManaAb('${u}',o.abilities.findIndex(a=>a.kind==='mana'));}0`);
    if(h.js('!!S.manaChoice?.ord')){h.log('  choix :',h.js('S.manaChoice.ord.join(" | ")'),'; engagé :',h.js(`!!S.perms.find(x=>x.uid==='${u}').tapped`));h.js(`{const mc=S.manaChoice;delete S.manaChoice;doManaAb(mc.u,mc.i,mc.picks,{ord:${k}});}0`);}
    if(h.js('!!S.manaChoice')){h.log('  couleur demandée');return '';}return h.js(`poolText('p1')`);};
  const cas=async(aura,land,k=0)=>{await reset(...aura);const u=await h.add(land);h.js(`S.perms.find(x=>x.uid==='${u}').tapped=false;0`);h.log(aura.join('+'),'/',land,'->',tap(u,k));};
  await cas(['Damping Sphere'],'Forest');await cas(['Damping Sphere'],'Ancient Tomb');await cas(['Damping Sphere'],'Azorius Chancery');
  await cas(['Damping Sphere','Mana Reflection'],'Forest');
  await cas(['Damping Sphere','Mana Reflection'],'Azorius Chancery',0);await cas(['Damping Sphere','Mana Reflection'],'Azorius Chancery',1);
  await cas(['Contamination','Mana Reflection'],'Forest',0);await cas(['Contamination','Mana Reflection'],'Forest',1);
  await cas(['Contamination','Damping Sphere'],'Azorius Chancery');
  await cas(['Contamination','Damping Sphere','Mana Reflection'],'Azorius Chancery',0);
  for(const [aura,land] of [[['Damping Sphere'],'Ancient Tomb'],[['Damping Sphere','Mana Reflection'],'Azorius Chancery'],[['Damping Sphere','Mana Reflection'],'Forest'],[['Contamination','Mana Reflection'],'Forest']]){
    await reset(...aura);await h.add(land);h.js(`S.perms.forEach(x=>x.tapped=false);0`);
    h.log('paiement auto',aura.join('+'),land,': {2}',h.js(`payable('p1','{2}',0,compute(S).X).ok`),'{3}',h.js(`payable('p1','{3}',0,compute(S).X).ok`));}
};
