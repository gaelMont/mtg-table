// Pox (tiers arrondi au supérieur, étape par étape), Phthisis (PV = force + endurance), Peer into the Abyss (moitié des PV, 119, 701)
module.exports=async(W,h)=>{
  const cast=async(name,tg)=>{await h.add(name,'hand','p1');h.js(`const e=Z('p1','hand').find(x=>x.card.name===${JSON.stringify(name)});takeCard(e.id);S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:${JSON.stringify(tg||[])},targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);await h.sleep(50);};
  const clear=()=>h.js(`for(const p of ['p1','p2'])for(const z of ['hand','battlefield','library'])for(const e of (z==='battlefield'?S.perms.filter(q=>q.owner===p):Z(p,z)).slice())z==='battlefield'?S.perms.splice(S.perms.indexOf(e),1):takeCard(e.id);0`);
  clear();
  // Phthisis : cible 3/4 de p2 -> p2 perd 7
  const g=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`S.players.find(p=>p.id==='p2').life=20;0`);
  await cast('Phthisis',[g]);
  h.log('Phthisis : vie p2',h.js(`S.players.find(p=>p.id==='p2').life`),'créatures',h.js(`S.perms.filter(q=>q.owner==='p2').length`));
  // Peer : p2 20 -> 10 PV (moitié 10), bibliothèque 5 -> pioche 3
  clear();
  for(let i=0;i<5;i++)await h.add('Plains','library','p2');
  h.js(`S.players.find(p=>p.id==='p2').life=21;0`);
  await cast('Peer into the Abyss',['P:p2']);
  h.log('Peer : vie p2',h.js(`S.players.find(p=>p.id==='p2').life`),'main',h.js(`Z('p2','hand').length`),'bib',h.js(`Z('p2','library').length`));
  // Pox : p1 7 PV, p2 10 PV ; p2 : 4 cartes, 4 créatures, 5 terrains
  clear();
  h.js(`S.players.find(p=>p.id==='p1').life=7;S.players.find(p=>p.id==='p2').life=10;0`);
  for(let i=0;i<4;i++){await h.add('Plains','hand','p2');await h.add('Grizzly Bears','battlefield','p2');}
  for(let i=0;i<5;i++)await h.add('Forest','battlefield','p2');
  await cast('Pox');
  h.js(`resolveTop();let g=0;while(pick&&g++<12){const q=pick.qs[pick.i];answer(q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):'yes');}0`);
  await h.sleep(100);
  h.log('Pox : vie',h.js(`['p1','p2'].map(p=>S.players.find(q=>q.id===p).life).join('/')`));
  h.log('Pox : p2 main',h.js(`Z('p2','hand').length`),'créatures',h.js(`S.perms.filter(q=>q.owner==='p2'&&q.card.types.includes('Creature')).length`),'terrains',h.js(`S.perms.filter(q=>q.owner==='p2'&&q.card.types.includes('Land')).length`));
};
