// Sarulf : +1 marqueur par permanent adverse mis au cimetière ; à l'entretien, retire tous les marqueurs et exile les autres non-terrains de valeur de mana <= N.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];0`);
  await h.jsa(`const c=await dbCard('Sarulf, Realm Eater');addPerm(clone(c),'p1',{enteredTurn:S.turn});return 1`);
  const b=await h.add('Grizzly Bears','battlefield','p2');
  await h.add('Hill Giant','battlefield','p2');
  await h.add('Serra Angel','battlefield','p1');
  await h.add('Forest','battlefield','p2');
  await h.add('Llanowar Elves','battlefield','p2');
  const st=()=>h.js(`S.perms.map(p=>p.card.name+(p.counters['+1/+1']?':'+p.counters['+1/+1']:'')).sort().join(' | ')`);
  const run=()=>{let g=0;while((h.js(`S.stack.length`)||h.js(`S.pending.length`))&&g++<8){h.js(`pushPending();resolveTop();0`);let k=0;while(h.js(`!!pick`)&&k++<6){const q=h.js(`pick.qs[pick.i].key`);h.js(q==='may'?`answer('yes')`:`answer([pick.qs[pick.i].opts[0][0]])`);}}};
  h.js(`removePerm('${b}','gy',compute(S).X);pushPending();0`);run();
  h.log('après mort de l\'ours adverse',await st());
  h.js(`S.active='p1';emit({type:'step',step:'upkeep',player:'p1'},compute(S).X);pushPending();0`);run();
  h.log('après entretien (N=1)',await st());
};
