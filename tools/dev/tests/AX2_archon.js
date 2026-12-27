// Archon of Coronation : monarque, les blessures ne font pas perdre de PV (614.1, 120.3a) ; commandant et lien de vie comptent toujours.
module.exports=async(W,h)=>{
  await h.add('Archon of Coronation','battlefield','p1');
  const g=await h.add('Grizzly Bears','battlefield','p2');
  const hit=(m,t)=>h.js(`S.monarch=${m};R.X=compute(S).X;const l=P_('${t}').life;dealDmg(R.X.objs['${g}'],'P:${t}',3,false,R.X);'perd '+(l-P_('${t}').life)`);
  h.log('p1 monarque, p1 blessé :',hit("'p1'",'p1'));
  h.log('p1 monarque, p2 blessé :',hit("'p1'",'p2'));
  h.log('p2 monarque, p1 blessé :',hit("'p2'",'p1'));
  h.log('perte de PV directe :',h.js(`S.monarch='p1';const l=P_('p1').life;lifeAdd('p1',-2);'perd '+(l-P_('p1').life)`));
};
