// Reincarnation : capacité différée « meurt ce tour-ci », carte choisie à la résolution, sous le contrôle du propriétaire.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const b=await h.add('Grizzly Bears','battlefield','p2');
  await h.add('Colossal Dreadmaw','graveyard','p2');await h.add('Hill Giant','graveyard','p1');
  const c=await h.add('Reincarnation','hand','p1');
  h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${c}').card,'p1','cast',null,null,'${c}');pick.sel={'0':['${b}']};render();doStack();resolveTop();0`);
  h.js(`removePerm('${b}','gy',compute(S).X);pushPending();resolveTop();0`);
  h.log('choix',h.js(`pick?pick.qs[pick.i].opts.map(o=>o[1]).sort().join(','):'aucun'`));
  h.js(`if(pick){const q=pick.qs[pick.i];answer([q.opts.find(o=>o[1]==='Grizzly Bears')[0]]);}0`);
  h.log('retour',h.js(`S.perms.map(p=>p.card.name+' '+p.controller).join(',')`));
  h.log('cimetière p2',h.js(`Z('p2','graveyard').map(e=>e.card.name).join(',')`),'différées',h.js(`(S.delayed||[]).length`));
};
