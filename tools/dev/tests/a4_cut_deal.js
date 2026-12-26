// Cut a Deal : chaque adversaire pioche, puis tu pioches une carte par adversaire ayant pioché ainsi (121.1)
module.exports=async(W,h)=>{
  for(let i=0;i<3;i++){await h.add('Plains','library','p1');await h.add('Plains','library','p2');}
  const cast=async()=>{await h.add('Cut a Deal','hand','p1');h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Cut a Deal');takeCard(e.id);S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);};
  const st=()=>h.js(`['p1','p2'].map(p=>p+' main '+Z(p,'hand').length+' bibliothèque '+Z(p,'library').length).join(' ; ')`);
  h.js(`for(const p of ['p1','p2'])for(const e of Z(p,'hand').slice())takeCard(e.id);0`);
  h.log('avant',st());
  await cast();
  h.log('l\'adversaire pioche, tu pioches',st());
  h.js(`for(const e of Z('p2','library').slice())takeCard(e.id);0`);
  h.log('bibliothèque adverse vide',st());
  await cast();
  h.log('personne ne pioche',st());
  // 3 joueurs : p3 n'a plus de bibliothèque, il ne pioche pas ; tu pioches une seule carte (un seul adversaire a pioché)
  // p2 a perdu en piochant à vide (704.5b, 104.2a) : remis en jeu pour ce second scénario
  h.js(`delete S.result;for(const p of S.players){p.lost=false;p.drewEmpty=false;}const q=JSON.parse(JSON.stringify(S.players[1]));q.id='p3';q.name='Troisième';q.zones={hand:[],library:[],graveyard:[],exile:[],command:[]};S.players.push(q);for(const e of Z('p2','library').slice())takeCard(e.id);0`);
  for(let i=0;i<3;i++)await h.add('Plains','library','p2');
  h.js(`for(const e of Z('p1','hand').slice())takeCard(e.id);0`);
  await cast();
  h.log('3 joueurs, p3 sans bibliothèque',h.js(`['p1','p2','p3'].map(p=>p+' main '+Z(p,'hand').length).join(' ; ')`));
};
