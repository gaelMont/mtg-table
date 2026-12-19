// Ludevic : à chaque étape de fin, ce joueur peut piocher si un autre joueur que le contrôleur a perdu des PV ce tour (119.3)
module.exports=async(W,h)=>{
  h.js(`S.perms.length=0;S.emblems=[];S.stack.length=0;S.pending.length=0;0`);
  await h.add('Ludevic, Necro-Alchemist','battlefield','p1');
  const hand=p=>h.js(`Z('${p}','hand').length`);
  const go=async(act,lost,rep)=>{const b=await hand(act);
    h.js(`S.active='${act}';S.ts.lifeLost=${JSON.stringify(lost)};enterStep('end');pushPending();0`);
    const n=h.js(`S.stack.length`);let g=0;
    while(h.js(`S.stack.length`)&&g++<6){h.js(`resolveTop();0`);let k=0;while(h.js(`!!pick`)&&k++<4){const q=h.js(`pick.qs[pick.i]`);h.js(q.key==='may'?`answer('yes')`:`answer(${JSON.stringify(q.a?q.a[rep?q.a.length-1:0][0]:[q.opts[0][0]])})`);}}
    h.js(`S.stack.length=0;S.pending.length=0;0`);
    return `${act} pile=${n} main ${b} -> ${await hand(act)}`;};
  h.log('p2 actif, seul p1 a perdu des PV',await go('p2',{p1:3},1));
  h.log('p2 actif, p2 a perdu des PV',await go('p2',{p2:2},1));
  h.log('p1 actif, p2 a perdu des PV',await go('p1',{p2:2},1));
  h.log('p1 actif, p2 a perdu des PV, refuse',await go('p1',{p2:2},0));
  h.log('p1 actif, aucune perte',await go('p1',{},1));
};
