// Coût « mettre la source au-dessous de la bibliothèque » (Timestream Navigator, 118.3, 602.2)
module.exports=async(W,h)=>{
  await h.add('Forest','library','p1');await h.add('Forest','library','p1');
  const u=await h.add('Timestream Navigator','battlefield','p1');
  h.js(`P_('p1').blessing=true;S.active='p1';S.phase='main1';S.stack=[];S.pending=[];S.extraTurns=[];for(const p of S.perms)p.sick=false;P_('p1').pool={W:0,U:4,B:0,R:0,G:0,C:0};render();0`);
  h.js(`openCheck(null,null,'ability','${u}',0);render();0`);
  h.log('coûts :',h.js(`xCosts(pick).map(e=>e.kind).join()+' / '+String(costOf(pick))`));
  h.js(`doStack();0`);
  h.log('sur le champ de bataille :',h.js(`S.perms.some(p=>p.uid==='${u}')`));
  h.log('dernière carte de la bibliothèque :',h.js(`Z('p1','library').at(-1).card.name`));
  h.js(`resolveTop();0`);
  h.log('tours supplémentaires :',h.js(`(S.extraTurns||[]).join()`));
};
