// Accumulated Knowledge : pioche 1, puis autant que de cartes du même nom dans tous les cimetières (le sort en résolution n'y est pas, 608.2n).
module.exports=async(W,h)=>{
  const hand=()=>h.js(`Z('p1','hand').length`);
  const run=async()=>{
    const nGy=await h.js(`S.players.reduce((t,p)=>t+Z(p.id,'graveyard').filter(e=>e.card.name==='Accumulated Knowledge').length,0)`);
    h.js(`S.stack=[];['p1','p2'].forEach(p=>{S.players.find(x=>x.id===p);});0`);
    const sp=await h.add('Accumulated Knowledge','hand','p1');
    const b=await hand();
    h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Accumulated Knowledge');Z('p1','hand').splice(Z('p1','hand').indexOf(e),1);const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
    h.log(nGy+' exemplaire(s) au cimetière : cartes piochées',(await hand())-(b-1));
  };
  for(let i=0;i<12;i++)await h.add('Island','library','p1');
  await run();
  await h.add('Accumulated Knowledge','graveyard','p2');
  await h.add('Grizzly Bears','graveyard','p2');
  await run();
  await h.add('Accumulated Knowledge','graveyard','p1');
  await run();
};
