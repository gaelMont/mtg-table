// Wayward Swordtooth : ne peut ni attaquer ni bloquer sans la bénédiction de la cité (508.1c, 509.1b, 702.131)
module.exports=async(W,h)=>{
  const u=await h.add('Wayward Swordtooth','battlefield','p1');
  await h.js(`S.perms.find(p=>p.uid==='${u}').sick=false;0`);
  const r=()=>h.js(`(()=>{const X=compute(S).X;const p=S.perms.find(q=>q.uid==='${u}');return canAttack(p,X.objs['${u}'],X).filter(s=>/Swordtooth/.test(s)).length?'bloquée':'libre'})()`);
  h.log('sans bénédiction, attaque',await r());
  await h.js(`P_('p1').blessing=true;0`);
  h.log('avec bénédiction, attaque',await r());
  await h.js(`P_('p1').blessing=false;0`);
  h.log('blocage sans bénédiction',await h.js(`rulesOf(compute(S).X,['cantAttackBlock']).length`));
  h.log('terres supplémentaires',await h.js(`rulesOf(compute(S).X,['player']).filter(x=>x.r.lands).length`));
};
