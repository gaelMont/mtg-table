// Oubliette : la créature ciblée passe hors phase jusqu'à ce que la source parte, puis revient engagée (610.3, 702.26).
module.exports=async(W,h)=>{
  const drain=()=>{for(let i=0;i<6&&h.js(`S.stack.length`);i++){h.js(`resolveTop();pushPending();0`);
    while(h.js(`!!pick`)){h.js(`answer(pick.qs[pick.i].opts?[pick.qs[pick.i].opts[0][0]]:'yes')`);}}};
  h.js(`S.perms=[];0`);
  const b=await h.add('Grizzly Bears','battlefield','p2');
  const o=await h.add('Oubliette','battlefield','p1');
  h.js(`emit({type:'etb',uid:'${o}',player:'p1'});pushPending();0`);
  for(let i=0;i<3&&h.js(`!!pick`);i++)h.js(`answer(pick.qs[pick.i].opts?[pick.qs[pick.i].opts[0][0]]:'yes')`);
  drain();
  const st=()=>h.js(`(()=>{const p=S.perms.find(q=>q.uid==='${b}');return 'horsphase:'+!!p.phasedOut+' engage:'+!!p.tapped})()`);
  h.log('A apres ETB',await st());
  h.js(`S.active='p2';phasingStep('p2');0`);h.log('B phase de l adversaire',await st());
  h.js(`removePerm('${o}','gy',compute(S).X);0`);
  h.log('C Oubliette part',await st());
};
