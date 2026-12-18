// Yorion, Sky Nomad : exil non ciblé de n'importe quel nombre d'autres permanents non-terrain qu'on possède et contrôle, retour à la prochaine étape de fin (115.1, 610, 603.7)
module.exports=async(W,h)=>{
  await h.js(`S.perms=[];S.stack=[];S.pending=[];0`);
  const bears=await h.add('Grizzly Bears','battlefield','p1');
  const rock=await h.add('Sol Ring','battlefield','p1');
  await h.add('Forest','battlefield','p1');
  await h.add('Hill Giant','battlefield','p2');
  const names=p=>h.js(`S.perms.filter(q=>q.controller==='${p}').map(q=>q.card.name).sort().join(',')`);
  const y=await h.jsa(`const c=await dbCard('Yorion, Sky Nomad');const p=addPerm(clone(c),'p1',{enteredTurn:S.turn});emit({type:'etb',uid:p.uid},compute(S).X);pushPending();return p.uid`);
  await h.js(`resolveTop();0`);
  h.log('question',await h.js(`pick?pick.qs[pick.i].key.split(':')[0]+' '+pick.qs[pick.i].opts.map(o=>o[1]).sort().join('/'):'aucune'`));
  await h.js(`answer(['${bears}','${rock}'])`);
  h.log('après exil p1',await names('p1'));
  h.log('p2 inchangé',await names('p2'));
  h.log('delayed en attente',await h.js(`(S.delayed||[]).length>0?'oui':'non'`));
  await h.js(`S.active='p1';enterStep('end');pushPending();let g=0;while(S.stack.length&&g++<5)resolveTop();0`);
  h.log('après étape de fin p1',await names('p1'));
};
