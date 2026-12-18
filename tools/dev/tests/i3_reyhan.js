// Reyhan : quand une créature que tu contrôles meurt avec des marqueurs +1/+1 (dernière information), mets-en autant sur une créature ciblée.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];0`);
  await h.jsa(`const c=await dbCard('Reyhan, Last of the Abzan');addPerm(clone(c),'p1',{enteredTurn:S.turn});return 1`);
  const a=await h.add('Grizzly Bears','battlefield','p1');
  const b=await h.add('Hill Giant','battlefield','p1');
  const c=await h.add('Llanowar Elves','battlefield','p1');
  h.js(`S.perms.find(p=>p.uid==='${a}').counters['+1/+1']=2;0`);
  const st=()=>h.js(`S.perms.map(p=>p.card.name+':'+(p.counters['+1/+1']||0)).join(' | ')`);
  const kill=u=>{h.js(`S.pending=[];S.stack=[];removePerm('${u}','gy',compute(S).X);pushPending();0`);h.log(' pile',h.js(`S.stack.length`));
    let g=0;while(h.js(`S.stack.length`)&&g++<6){h.js(`resolveTop();0`);let k=0;while(h.js(`!!pick`)&&k++<6){const q=h.js(`pick.qs[pick.i].key`);h.js(q==='may'?`answer('yes')`:`answer([pick.qs[pick.i].opts[0][0]])`);}}};
  h.log('départ',await st());
  h.log('mort de Bears (2 marqueurs)');kill(a);h.log(' ',await st());
  h.log('mort de Elves (0 marqueur) : rien');kill(c);h.log(' ',await st());
};
