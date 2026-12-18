// Disaster Radius : coût supplémentaire « révéler une carte créature de ta main », X = sa valeur de mana (601.2b, 202.3)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const a=await h.add('Grizzly Bears','battlefield','p2');
  const b=await h.add('Serra Angel','battlefield','p2');
  const c=await h.add('Serra Angel','battlefield','p1');
  const r=await h.add('Hill Giant','hand','p1');
  await h.add('Disaster Radius','hand','p1');
  h.log('coût extra',h.js(`JSON.stringify(dbCard&&Z('p1','hand').find(x=>x.card.name==='Disaster Radius').card.spell.extra.map(e=>e.kind))`));
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Disaster Radius');const hg=Z('p1','hand').find(x=>x.card.name==='Hill Giant');takeCard(e.id);S.stack.push({uid:'sr',kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{_cost:{mv:hg.card.mv}},forced:false,thisAb:null});resolveTop();0`);
  await h.sleep(50);
  h.log('Blessures (Hill Giant mv 4) ours p2/ange p2/ange p1',h.js(`['p2:Grizzly Bears','p2:Serra Angel','p1:Serra Angel'].map(k=>{const [c,n]=k.split(':');return (S.perms.find(q=>q.controller===c&&q.card.name===n)||{damage:'mort'}).damage||0}).join('/')`));
};
