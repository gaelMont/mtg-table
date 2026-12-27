// Conundrum Sphinx : noms dans l'ordre APNAP, carte au nom choisi en main, sinon au-dessous (jamais celle nommée par un autre).
module.exports=async(W,h)=>{
  const c=await h.add('Conundrum Sphinx');
  h.js(`S.stack=[];S.pending=[];S.active='p1';for(const p of S.players){Z(p.id,'hand').length=0;Z(p.id,'library').length=0;}0`);
  for(const p of ['p1','p2']){await h.add('Forest','library',p);await h.add('Island','library',p);}
  h.js(`for(const p of ['p1','p2'])Z(p,'library').sort((a,b)=>(a.card.name==='Island')-(b.card.name==='Island'));emit({type:'attacks',uid:'${c}'},compute(S).X);pushPending();0`);
  await h.jsa(`await dbIndex();`);
  h.js(`resolveTop();0`);
  h.js(`answer('');0`);h.log('nom vide refusé',h.js('pick.i===0&&!!pick'));
  const N={p1:'Forest',p2:'Island',p3:'Forest'};
  for(let i=0;i<6&&h.js('!!pick');i++){const p=h.js(`pick.qs[pick.i].key.split(':').pop()`);h.log('choix',p);h.js(`answer('${N[p]}');0`);await h.sleep(100);}
  for(const p of h.js(`S.players.map(p=>p.id)`))h.log(p,'main',h.js(`Z('${p}','hand').map(e=>e.card.name).join(',')`),'bibliothèque',h.js(`Z('${p}','library').map(e=>e.card.name).join(',')`));
};
