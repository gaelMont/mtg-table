// Phyrexian Dreadnought : un total de force insuffisant est refusé et redemandé (118.3), sans paiement partiel.
module.exports=async(W,h)=>{
  h.js('S.perms=[];0');
  await h.add('Grizzly Bears');await h.add('Grizzly Bears');const d=await h.add('Phyrexian Dreadnought');
  h.js(`S.active='p1';S.phase='main1';emit({type:'etb',uid:'${d}'},compute(S).X);pushPending();resolveTop();0`);
  const rep=n=>h.js(`answer(pick.qs[pick.i].opts.filter(o=>/Grizzly/.test(o[1])).slice(0,${n}).map(o=>o[0]));0`);
  const etat=()=>h.js(`(pick?'question ('+(/insuffisante/.test(pick.qs[pick.i].q)?'redemandée':'première')+'), ':'')+'pile '+S.stack.length+', sur le champ '+S.perms.map(p=>p.card.name).join(' / ')`);
  h.log(etat());rep(2);h.log('force 4 choisie :',etat());rep(0);h.log('aucun choix :',etat());
};
