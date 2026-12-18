// Bruvac the Grandiloquent : l'adversaire meule deux fois plus (701.17a, 614.1a) ; pas toi
module.exports=async(W,h)=>{
  h.js(`S.stack=[];S.pending=[];0`);
  await h.add('Bruvac the Grandiloquent','battlefield','p1');
  for(let i=0;i<20;i++){await h.add('Island','library','p2');}
  const gy=p=>h.js(`Z('${p}','graveyard').length`);
  await h.add('Mind Sculpt','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Mind Sculpt');takeCard(e.id);const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['P:p2'],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
  h.log('cimetière p2 après meule 7 :',await gy('p2'));
  for(let i=0;i<10;i++){await h.add('Island','library','p1');}
  await h.add('Thought Scour','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Thought Scour');takeCard(e.id);const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['P:p1'],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
  h.log('cimetière p1 après Thought Scour sur soi (2 + le sort, non doublé) :',await gy('p1'));
};
