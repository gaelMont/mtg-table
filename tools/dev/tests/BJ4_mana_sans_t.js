// Paiement automatique des capacités de mana sans {T} (Vivi Ornitier) ; Vexing Puzzlebox payé par sa capacité de mana {T}.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.turn=3;S.phase='main1';for(const p of S.players)for(const z in p.zones)p.zones[z]=[];0`);
  const v=await h.add('Vivi Ornitier','battlefield','p1');
  const pay=c=>h.js(`(()=>{const r=payable('p1','${c}',0,compute(S).X);return r.ok?(r.sources||[]).map(s=>s.name+(s.free?'*':'')).join()+' float='+(r.floatOut||[]).length:'non'})()`);
  h.log('force 0 :',pay('{U}'));
  h.js(`const p=S.perms.find(p=>p.uid==='${v}');p.counters={'+1/+1':3};p.tapped=true;p.enteredTurn=S.turn;0`);
  h.log('force 3, engagée, malade :',pay('{1}{U}{R}'),'| {G} :',pay('{G}'),'| {R} seul :',pay('{R}'));
  h.js(`S.active='p2';0`);h.log('tour adverse :',pay('{U}'));h.js(`S.active='p1';0`);
  await h.add('Island','battlefield','p1');
  h.log('île suffit :',pay('{U}'));
  h.js(`autoPay('p1',payable('p1','{2}{R}',0,compute(S).X),compute(S).X);0`);
  h.log('après paiement : île engagée',h.js(`S.perms.find(p=>p.card.name==='Island').tapped`),'réserve',h.js(`JSON.stringify(poolOf('p1'))`),'| deuxième fois :',h.js(`Object.keys(poolOf('p1')).forEach(k=>delete poolOf('p1')[k]);0`)||pay('{R}'));
  h.js(`S.perms=[];0`);await h.add('Vexing Puzzlebox','battlefield','p1');
  h.log('Puzzlebox :',pay('{G}'));
};
