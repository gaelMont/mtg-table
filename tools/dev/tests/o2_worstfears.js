// Worst Fears : contrôle du prochain tour d'un joueur (722.1) puis la carte est exilée au lieu d'aller au cimetière
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';S.turnControl=[];S.extraTurns=[];for(const p of S.players){Z(p.id,'hand').length=0;Z(p.id,'graveyard').length=0;Z(p.id,'exile').length=0;}0`);
  await h.add('Worst Fears','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Worst Fears');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['P:p2'],targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
  h.log('contrôle',h.js(`JSON.stringify((S.turnControl||[]).map(c=>[c.by,c.target,c.extraAfter]))`));
  h.log('exil',h.js(`Z('p1','exile').filter(e=>e.card.name==='Worst Fears').length`),'; cimetière',h.js(`Z('p1','graveyard').filter(e=>e.card.name==='Worst Fears').length`));
};
