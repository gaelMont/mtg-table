// Demigod of Revenge : « quand tu lances ce sort », les homonymes reviennent de ton cimetière (603.2, 601.2i).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;pick=null;S.active='p1';S.phase='main1';S.players.forEach(p=>{Z(p.id,'graveyard').length=0});0`);
  await h.add('Demigod of Revenge','graveyard','p1');await h.add('Demigod of Revenge','graveyard','p1');await h.add('Grizzly Bears','graveyard','p1');await h.add('Demigod of Revenge','graveyard','p2');await h.add('Demigod of Revenge','battlefield','p1');
  const id=await h.add('Demigod of Revenge','hand','p1');
  h.js(`openCheck(locate('${id}').e.card,'p1','cast',null,null,'${id}');doStack();render();0`);
  h.log('en attente',h.js(`S.pending.length`),'| pile',h.js(`S.stack.map(x=>x.name).join(',')`));
  h.js(`pushPending();0`);h.log('pile après mise en pile',h.js(`S.stack.map(x=>x.name+':'+x.kind).join(',')`));
  h.js(`resolveTop();render();0`);
  h.log('champ',h.js(`S.perms.filter(p=>p.card.name==='Demigod of Revenge').length`),'| cim p1',h.js(`Z('p1','graveyard').map(e=>e.card.name).join(',')`),'| cim p2',h.js(`Z('p2','graveyard').length`),'| pile',h.js(`S.stack.map(x=>x.name+':'+x.kind).join(',')`));
};
