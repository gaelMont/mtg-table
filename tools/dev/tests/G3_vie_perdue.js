// Astarion : « Feed » fait perdre autant de points de vie que le joueur ciblé en a déjà perdu ce tour-ci.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';P_('p2').life=20;0`);
  const a=await h.add('Astarion, the Decadent','battlefield','p1');
  h.js(`lifeAdd('p2',-4);0`);
  h.js(`runActions(S.perms.find(p=>p.uid==='${a}').card.abilities[2].modes[0].actions,{name:'Astarion',controller:'p1',srcUid:'${a}',params:{}},compute(S).X,['P:p2'],{},'z');0`);
  h.log('p2',h.js(`P_('p2').life`),'perdu',h.js(`S.ts.lifeLost.p2`));
};
