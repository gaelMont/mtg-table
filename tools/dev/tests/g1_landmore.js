// Archaeomancer's Map : terrain adverse qui arrive, condition « plus de terrains que toi » (603.4).
module.exports=async(W,h)=>{
  const names=(p,z)=>h.js(`(${z==='hand'?`Z('${p}','hand').map(e=>e.card.name)`:`S.perms.filter(q=>q.controller==='${p}').map(q=>q.card.name)`}).sort().join(',')`);
  const drain=()=>{for(let i=0;i<4&&h.js(`S.stack.length`);i++){h.js(`resolveTop();0`);
    while(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i].key`);h.js(q==='may'?`answer('yes')`:`answer([pick.qs[pick.i].opts[0][0]])`);}}};
  const land=async(pl)=>{const u=await h.add('Forest','battlefield',pl);h.js(`emit({type:'etb',uid:'${u}',player:'${pl}'});pushPending();0`);};
  h.js(`S.perms=[];0`);
  await h.add('Archaeomancer\'s Map','battlefield','p1');
  await h.add('Mountain','hand','p1');
  h.log('A 1 contre 0 : p2 a plus');await land('p2');h.log(' pile',h.js(`S.stack.length`));drain();h.log(' main p1',await names('p1','hand'),'terrains p1',await names('p1','bf'));
  await h.add('Mountain','hand','p1');
  h.log('B egalite : rien');await h.add('Forest','battlefield','p1');await land('p2');h.log(' pile',h.js(`S.stack.length`));
  h.log('C terrain de p1 : rien');await land('p1');h.log(' pile',h.js(`S.stack.length`));
};
