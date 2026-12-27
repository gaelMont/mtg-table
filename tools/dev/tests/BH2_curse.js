// Volrath's Curse : bloque attaque, blocage et activations ; sacrifice pour ignorer jusqu'à la fin du tour (116.2d)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  let other;
  const elf=await h.add('Llanowar Elves','battlefield','p1');
  const aura=await h.jsa(`const c=clone(await dbCard("Volrath's Curse"));const a=addPerm(c,'p2');a.attachedTo='${elf}';render();return a.uid`);
  const rock=await h.add('Ornithopter','battlefield','p1');
  other=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`S.perms.forEach(p=>p.ctlTurn=0);render();0`);
  const st=t=>h.log(t,h.js(`(()=>{const X=compute(S).X,p=S.perms.find(q=>q.uid==='${elf}'),o=X.objs['${elf}'];return 'attaque:'+(canAttack0(p,o,X).some(r=>r.includes('Volrath'))?'non':'oui')+' blocage:'+(canBlock0(p,o,X.objs['${other}'],X).some(r=>r.includes('Volrath'))?'non':'oui')+' activation:'+(actBlocked(o,'p1',X,true,null)?'non':'oui')})()`));
  st('enchanté');
  h.log('permanent adverse refusé :',!h.js(`ignoreBySac('${aura}','${other}')`));
  h.js(`R.X=compute(S).X;openIgnore('${aura}');0`);
  h.log('choix proposés :',h.js(`pick.qs[0].opts.map(o=>o[1]).join(',')`));
  h.js(`pick.done({sac:['${rock}']});pick=null;render();0`);
  h.log('Ornithopter au cimetière :',h.js(`Z('p1','graveyard').map(e=>e.card.name).join()`));
  st('après sacrifice');
  h.js(`S.turn++;render();0`);st('tour suivant');
  h.js(`R.X=compute(S).X;ignoreBySac('${aura}','${elf}');render();0`);
  h.log('créature sacrifiée, aura au cimetière :',h.js(`Z('p2','graveyard').map(e=>e.card.name).join()`));
};
