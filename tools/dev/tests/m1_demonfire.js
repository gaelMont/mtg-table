// Demonfire : Hellbent (main vide) rend le sort incontrable et ses blessures non prévenables ; sinon contrable (101.2, 615)
module.exports=async(W,h)=>{
  const push=async(hand)=>{h.js(`S.perms=[];S.stack=[];for(const z of ['hand'])for(const e of Z('p1',z).slice())takeCard(e.id);S.players.find(p=>p.id==='p2').life=20;0`);
    await h.add('Demonfire','hand','p1');for(let i=0;i<hand;i++)await h.add('Plains','hand','p1');
    h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Demonfire');takeCard(e.id);S.stack.push({uid:'sd',kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['P:p2'],targets2:[]}],params:{X:3},forced:false,thisAb:null});0`);};
  await push(0);
  h.log('main vide : contre',h.js(`counterObj0('sd','graveyard','x')`));
  await push(1);
  h.log('1 carte en main : contre',h.js(`String(counterObj0('sd','graveyard','x')).slice(0,40)`));
  await push(0);
  h.js(`resolveTop();0`);await h.sleep(50);
  h.log('PV p2 (20-3)',h.js(`S.players.find(p=>p.id==='p2').life`));
};
