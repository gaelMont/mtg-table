// Epic Experiment : exile X cartes, lance gratuitement les éphémères/rituels de VM X ou moins, le reste au cimetière (608.2g, 118.9).
module.exports=async(W,h)=>{
  const gy=()=>h.js(`Z('p1','graveyard').map(e=>e.card.name).sort().join(',')`);
  const ex=()=>h.js(`Z('p1','exile').map(e=>e.card.name).sort().join(',')`);
  const run=async(x,cast)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';S.players.forEach(p=>{Z(p.id,'library').length=0;Z(p.id,'graveyard').length=0;Z(p.id,'exile').length=0;Z(p.id,'hand').length=0});0`);
    for(const n of ['Plains','Wrath of God','Time Walk','Lightning Bolt','Forest'].reverse())await h.add(n,'library','p1');
    await h.add('Epic Experiment','hand','p1');
    h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Epic Experiment');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{X:${x}},forced:false,thisAb:null});resolveTop();0`);
    h.log('lançable :',h.js(`S.loop?S.loop.castable.map(id=>locate(id).e.card.name).sort().join(','):'aucune'`));
    if(cast&&h.js(`!!S.loop&&S.loop.castable.length`)){h.js(`const id0=S.loop.castable[0];openCheck(locate(id0).e.card,'p1','cast',null,null,id0);0`);h.js(`doStack();0`);h.log('pile :',h.js(`S.stack.map(s=>s.card?.name||s.name).join(',')`));}
    if(h.js(`!!S.loop`))h.js(`loopStep('loopstop',{});0`);
    h.log('exil :',await ex(),'| cimetière :',await gy());
  };
  h.log('A X=3, lance le premier');await run(3,true);
  h.log('B X=3, ne lance rien');await run(3,false);
  h.log('C X=2 : Wrath of God (VM 4) pas lançable');await run(2,false);
};
