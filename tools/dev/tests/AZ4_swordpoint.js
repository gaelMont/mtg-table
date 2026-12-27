// Sword-Point Diplomacy : chaque adversaire paie dans l'ordre APNAP (101.4, 119.4).
module.exports=async(W,h)=>{
  h.js(`S.active='p1';S.phase='main1';S.stack=[];for(const e of Z('p1','library').slice())takeCard(e.id);for(const e of Z('p1','hand').slice())takeCard(e.id);while(S.players.length<4){const i=S.players.length+1;S.players.push({id:'p'+i,name:'J'+i,life:40,zones:{hand:[],library:[],graveyard:[],exile:[]}});}P_('p2').life=4;P_('p3').life=40;P_('p4').life=2;0`);
  for(const n of ['Forest','Island','Swamp'])await h.add(n,'library','p1');
  await h.jsa(`const c=clone(await dbCard('Sword-Point Diplomacy'));S.stack=[{uid:'s9',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',src:{controller:'p1',types:c.types,colors:['B'],name:c.name,card:c},units:[{...unitOf(c.spell,''),targets:[],targets2:[]}]}];resolveTop();return 0;`);
  h.log('ordre',h.js(`S.loop.order.join()`));
  const act=(a,id)=>h.js(`loop2Step(S.loop,'${a}',{id:${id}});0`);
  const fn=h.js(`typeof loop2Step`);
  if(fn!=='function'){h.log('pas de loop2Step');return;}
  const ids=JSON.parse(h.js(`JSON.stringify(S.loop.cards.map(e=>e.id))`));
  act('loopput',JSON.stringify(ids[0]));act('loopput',JSON.stringify(ids[1]));h.log('p2 coche (4 PV)',h.js(`S.loop.sel.length`));act('loopgo','null');
  h.log('PV p2',h.js(`P_('p2').life`),'| à',h.js(`S.loop.order[S.loop.idx]`),'reste',h.js(`S.loop.cards.length`));
  act('loopput',JSON.stringify(ids[1]));act('loopgo','null');
  h.log('PV p3',h.js(`P_('p3').life`),'| main',h.js(`Z('p1','hand').map(e=>e.card.name).join()`),'| exil',h.js(`Z('p1','exile').map(e=>e.card.name).sort().join()`),'| fini',h.js(`!S.loop`));
};
