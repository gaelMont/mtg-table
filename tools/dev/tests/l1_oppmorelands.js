// Gift of Estates : seulement si un adversaire contrôle plus de terrains que vous (recherche de 3 Plaines)
module.exports=async(W,h)=>{
  const run=async(mine,theirs)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});0`);
    for(let i=0;i<mine;i++)await h.add('Forest','battlefield','p1');
    for(let i=0;i<theirs;i++)await h.add('Forest','battlefield','p2');
    for(let i=0;i<4;i++)await h.add('Plains','library','p1');
    await h.add('Gift of Estates','hand','p1');
    h.js(`{const e=Z('p1','hand').find(x=>x.card.name==='Gift of Estates');Z('p1','hand').splice(Z('p1','hand').indexOf(e),1);const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();}0`);
    let g=0;while(h.js(`!!pick`)&&g++<10){const q=h.js(`pick.qs?pick.qs[pick.i]:null`);if(q&&q.opts)h.js(`answer(${JSON.stringify(q.opts.slice(0,3).map(o=>o[0]))})`);else h.js(`answer('yes')`);}
    h.log(`terrains ${mine} contre ${theirs} : Plaines en main`,h.js(`Z('p1','hand').filter(x=>x.card.name==='Plains').length`));
  };
  await run(1,2);await run(2,2);await run(3,2);
};
