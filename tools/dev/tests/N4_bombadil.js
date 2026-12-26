// Tom Bombadil : marqueurs de savoir parmi les sagas, puis dernier chapitre résolu (une fois par tour)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.ts={drawn:{},spells:{}};S.active='p1';for(const p of S.players)for(const z in p.zones)p.zones[z]=[];0`);
  const t=await h.add('Tom Bombadil','battlefield','p1');
  await h.add('Forest','library','p1');await h.add('The Eldest Reborn','library','p1');
  const s=await h.add('History of Benalia','battlefield','p1');
  h.js(`S.pending=[];0`);
  const kw=()=>h.js(`const o=compute(S).X.objs['${t}'];[hasKw(o,'Hexproof'),hasKw(o,'Indestructible')].join(',')`);
  h.js(`S.perms.find(p=>p.uid==='${s}').counters.lore=3;0`);h.log('3 marqueurs',kw());
  h.js(`S.perms.find(p=>p.uid==='${s}').counters.lore=4;0`);h.log('4 marqueurs',kw());
  h.js(`S.perms.find(p=>p.uid==='${s}').counters.lore=3;emitChapter(S.perms.find(p=>p.uid==='${s}'),2,3);0`);
  const run=()=>h.js(`const q=S.pending.shift();S.stack.push({uid:q.uid,kind:'trigger',name:q.srcName,text:q.ab.text,controller:q.controller,src:q.src,srcUid:q.srcUid,ev:q.ev,units:[{actions:clone(q.ab.do||[]),parts:[],targets:[],targets2:[],label:''}],params:{}});resolveTop();0`);
  h.log('en attente',h.js(`S.pending.map(q=>q.srcName).join(',')`));
  run();
  h.log('après chapitre III',h.js(`S.pending.map(q=>q.srcName).join(',')`));
  run();
  h.log('arrivées',h.js(`S.perms.map(p=>p.card.name).includes('The Eldest Reborn')`),'bibliothèque',h.js(`Z('p1','library').map(e=>e.card.name).join(',')`));
  h.js(`S.pending=[];emit({type:'finalChapter',uid:'${s}',player:'p1'});0`);
  h.log('deuxième fois',h.js(`S.pending.length`));
};
