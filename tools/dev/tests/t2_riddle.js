// Riddle of Lightning : scrute 3, révèle le dessus, blesse la cible d'autant que sa valeur de mana (701.22, 701.20).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});0`);
  const run=async(titre,noms,bas)=>{
    h.js(`for(const z of ['hand','library'])Z('p1',z).length=0;S.players.find(p=>p.id==='p2').life=20;0`);
    await h.add('Riddle of Lightning','hand','p1');
    for(const n of noms)await h.add(n,'library','p1');
    h.js(`const L=Z('p1','library');const ord=${JSON.stringify(noms)};L.sort((a,b)=>ord.indexOf(a.card.name)-ord.indexOf(b.card.name));0`);
    h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Riddle of Lightning');Z('p1','hand').splice(0,1);const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['P:p2'],targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
    if(noms.length){h.js(`answer(${bas?`[Z('p1','library')[0].id]`:'[]'});0`);}
    await h.sleep(30);
    h.log(titre,': pv de p2 =',h.js(`S.players.find(p=>p.id==='p2').life`),'; dessus =',h.js(`Z('p1','library')[0]?.card.name||'vide'`));
  };
  await run('Serra Angel (5) reste dessus',['Serra Angel','Grizzly Bears'],false);
  await run('Serra Angel mis dessous, Grizzly Bears (2) dessus',['Serra Angel','Grizzly Bears'],true);
  await run('bibliothèque vide',[],false);
};
