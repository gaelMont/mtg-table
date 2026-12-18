// Visions of Beyond : 1 carte, ou 3 si un cimetière (n'importe lequel) contient 20 cartes ou plus
module.exports=async(W,h)=>{
  const run=async(n1,n2)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';for(const q of ['p1','p2'])for(const z of ['hand','graveyard'])for(const e of Z(q,z).slice())takeCard(e.id);0`);
    for(let i=0;i<n1;i++)await h.add('Grizzly Bears','graveyard','p1');
    for(let i=0;i<n2;i++)await h.add('Grizzly Bears','graveyard','p2');
    const before=h.js(`Z('p1','hand').length`);
    await h.add('Visions of Beyond','hand','p1');
    h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Visions of Beyond');takeCard(e.id);S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
    h.log(`cimetières ${n1}/${n2} : cartes piochées`,h.js(`Z('p1','hand').length`)-before);
  };
  await run(0,0);await run(19,0);await run(0,20);await run(20,3);
};
