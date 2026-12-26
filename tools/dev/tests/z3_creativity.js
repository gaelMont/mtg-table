// Indomitable Creativity : par permanent détruit, son contrôleur trouve un artefact ou une créature ; indestructible non compté (701.8, 702.12b).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';for(const p of S.players){p.zones.library=[];p.zones.exile=[];p.zones.graveyard=[];}0`);
  const a=await h.add('Grizzly Bears','battlefield','p2');const b=await h.add('Hill Giant','battlefield','p2');const c=await h.add('Darksteel Myr','battlefield','p1');
  for(const n of ['Forest','Serra Angel','Island','Sol Ring','Plains'])await h.add(n,'library','p2');
  await h.add('Llanowar Elves','library','p1');
  await h.add('Indomitable Creativity','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==="Indomitable Creativity");takeCard(e.id);const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,way:null,units:[{...unitOf(e.card.spell,''),targets:['${a}','${b}','${c}'],targets2:[]}],params:{X:3},forced:false,thisAb:null});resolveTop();render();0`);
  const of=(p)=>h.js(`S.perms.filter(q=>q.controller==='${p}').map(q=>q.card.name).sort().join(', ')`);
  h.log('p2 :',of('p2'));
  h.log('p1 :',of('p1'),'| biblio p1',h.js(`Z('p1','library').length`));
  h.log('biblio p2 :',h.js(`Z('p2','library').map(e=>e.card.name).sort().join(', ')`),'| exil',h.js(`Z('p2','exile').length`));
};
