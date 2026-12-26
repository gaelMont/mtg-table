// Goblin Rock Sled : ne se dégage pas s'il a attaqué au dernier tour de son contrôleur
module.exports=async(W,h)=>{
  const s=await h.add('Goblin Rock Sled','battlefield','p1');
  await h.add('Mountain','battlefield','p2');
  const st=()=>h.js(`S.perms.find(p=>p.uid==='${s}').tapped?'engagé':'dégagé'`);
  const untap=(t)=>h.js(`S.turn=${t};S.turnOf[${t}]='p1';S.active='p1';S.phase='untap';enterStep('untap');0`);
  h.js(`S.turnOf={};S.turn=3;S.turnOf[3]='p1';S.active='p1';S.phase='attack';S.stack=[];S.pending=[];atkSel={'${s}':'p2'};exSel={};declareAttackers(true);0`);
  h.log('après attaque',await st());
  h.js(`S.turnOf[4]='p2';0`);
  await untap(5);h.log('dégagement suivant',await st());
  await untap(7);h.log('encore après',await st());
};
