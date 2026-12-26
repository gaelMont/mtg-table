// Dragonlord Kolaghan : sort de créature d'un adversaire du même nom qu'une carte de son cimetière (201.2, 603.2).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});0`);
  await h.add('Dragonlord Kolaghan');
  const cast=(n,fd)=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));S.pending=[];S.stack=[{uid:'s1',card:c,controller:'p2',faceDown:${!!fd}}];emit({type:'cast',player:'p2',card:c,stackUid:'s1'},compute(S).X);const r=S.pending.length;S.stack=[];S.pending=[];return r;`);
  h.log('cimetière vide :',await cast('Grizzly Bears'));
  await h.add('Grizzly Bears','graveyard','p1');h.log('mon cimetière seulement :',await cast('Grizzly Bears'));
  await h.add('Grizzly Bears','graveyard','p2');h.log('son cimetière :',await cast('Grizzly Bears'));
  h.log('face cachée :',await cast('Grizzly Bears',1));
  await h.add('Lightning Bolt','graveyard','p2');h.log('éphémère :',await cast('Lightning Bolt'));
  const l=await h.js(`S.players.find(p=>p.id==='p2').life`);
  await h.jsa(`const c=clone(await dbCard('Grizzly Bears'));S.stack=[{uid:'s1',card:c,controller:'p2'}];emit({type:'cast',player:'p2',card:c,stackUid:'s1'},compute(S).X);S.stack=[];pushPending();resolveTop();return 0;`);
  h.log('vie perdue :',l-(await h.js(`S.players.find(p=>p.id==='p2').life`)));
};
