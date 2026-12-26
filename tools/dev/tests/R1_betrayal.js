// Strategic Betrayal : l'adversaire ciblé choisit une de ses créatures, exilée avec son cimetière.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const a=await h.add('Grizzly Bears','battlefield','p2');const b=await h.add('Colossal Dreadmaw','battlefield','p2');
  await h.add('Llanowar Elves','graveyard','p2');await h.add('Shock','graveyard','p2');await h.add('Shock','graveyard','p1');
  await h.add('Strategic Betrayal','hand','p1');
  h.js(`openCheck(Z('p1','hand')[0].card,'p1','cast',null,null,Z('p1','hand')[0].id);pick.sel={'0':['P:p2']};render();doStack();resolveTop();0`);
  h.log('choix :',h.js(`pick?pick.qs[pick.i].q.replace(/^.*? : /,'').replace(/p2|Joueur 2/,'adversaire'):'aucun'`));
  h.js(`answer(['${b}']);0`);
  h.log('restent',h.js(`S.perms.map(p=>p.card.name).join(',')`),'| cim p2',h.js(`Z('p2','graveyard').length`),'| exil p2',h.js(`Z('p2','exile').map(e=>e.card.name).sort().join(',')`),'| cim p1',h.js(`Z('p1','graveyard').map(e=>e.card.name).sort().join(',')`));
};
