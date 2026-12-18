// Keeper of the Accord : comparaisons créatures/terrains à l'étape de fin adverse (603.4, condition « si »).
module.exports=async(W,h)=>{
  const names=p=>h.js(`S.perms.filter(q=>q.controller==='${p}').map(q=>q.card.name+(q.tapped?'(T)':'')).sort().join(',')`);
  const end=()=>{h.js(`S.active='p2';emit({type:'step',step:'end',player:'p2'});pushPending();0`);
    h.log(' pile',h.js(`S.stack.length`));
    for(let i=0;i<4&&h.js(`S.stack.length`);i++){h.js(`resolveTop();0`);
      while(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i].key`);h.js(q==='may'?`answer('yes')`:`answer([pick.qs[pick.i].opts[0][0]])`);}}};
  h.js(`S.perms=[];0`);
  await h.add('Keeper of the Accord','battlefield','p1');
  await h.add('Plains','library','p1');
  await h.add('Grizzly Bears','battlefield','p2');
  h.log('A egalite (1 contre 1)');end();h.log(' p1',await names('p1'));
  await h.add('Grizzly Bears','battlefield','p2');
  h.log('B plus de creatures');end();h.log(' p1',await names('p1'));
  await h.add('Forest','battlefield','p2');
  h.log('C plus de terrains');end();h.log(' p1',await names('p1'));
  h.log('D tour de p1 : rien');h.js(`S.active='p1';emit({type:'step',step:'end',player:'p1'});pushPending();0`);h.log(' pile',h.js(`S.stack.length`));
};
