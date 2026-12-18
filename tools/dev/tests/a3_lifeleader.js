// Ghazbán Ogre : au début de ton entretien, si un joueur a plus de points de vie que chacun des autres, il gagne le contrôle (119.1, 613.1b)
module.exports=async(W,h)=>{
  h.js(`for(const n of [3,4])S.players.push({id:'p'+n,name:'J'+n,life:40,zones:{hand:[],library:freshLib(),graveyard:[],exile:[]}});0`);
  const og=await h.add('Ghazbán Ogre','battlefield','p1');
  const ctl=()=>h.js(`compute(S).X.objs['${og}'].controller`);
  const upkeep=()=>{h.js(`S.active='p1';enterStep('upkeep');pushPending();0`);h.log('  pile',h.js(`S.stack.map(t=>t.kind+':'+t.name).join(' | ')||'vide'`));h.js(`while(S.stack.length)resolveTop();0`);};
  h.log('contrôleur initial',ctl());
  h.js(`S.players.forEach(p=>p.life=20);0`);
  h.log('égalité 20-20-20-20');upkeep();h.log('  contrôleur',ctl());
  h.js(`S.players.find(p=>p.id==='p1').life=25;0`);
  h.log('p1 en tête 25-20-20-20');upkeep();h.log('  contrôleur',ctl());
  h.js(`S.players.find(p=>p.id==='p2').life=30;0`);
  h.log('p2 en tête 25-30-20-20');upkeep();h.log('  contrôleur',ctl());
  h.log('p2 contrôle : entretien de p1');h.js(`S.active='p1';enterStep('upkeep');pushPending();0`);h.log('  pile',h.js(`S.stack.length`));
  const upk2=pid=>{h.js(`S.active='${pid}';enterStep('upkeep');pushPending();0`);h.js(`while(S.stack.length)resolveTop();0`);};
  h.js(`S.players.forEach(p=>p.life=20);S.players.find(p=>p.id==='p1').life=40;S.players.find(p=>p.id==='p2').life=40;0`);
  h.log('égalité en tête 40-40-20-20');upk2('p2');h.log('  contrôleur',ctl());
  h.js(`S.players.find(p=>p.id==='p1').life=41;0`);
  h.log('p1 en tête 41');upk2('p2');h.log('  contrôleur',ctl());
  h.log('durée de l\'effet',h.js(`(S.effects.find(e=>e.locked&&e.locked.includes('${og}'))||{}).duration`));
};
