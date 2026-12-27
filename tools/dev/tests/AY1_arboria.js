// Arboria : on n'attaque qu'un joueur qui a agi pendant son dernier tour (508.1c).
module.exports=async(W,h)=>{
  const u=await h.add('Grizzly Bears','battlefield','p1');await h.add('Arboria','battlefield','p1');
  const iss=df=>h.js(`atkSel={${JSON.stringify(u)}:'${df}'};const r=attackIssues(compute(S).X,true);atkSel={};r.length?'refusé':'permis'`);
  h.log('p2 inactif',iss('p2'));
  h.log('raison',h.js(`canAttack0(S.perms.find(p=>p.uid===${JSON.stringify(u)}),compute(S).X.objs[${JSON.stringify(u)}],compute(S).X).some(r=>/aucun adversaire/.test(r))`));
  h.js(`S.active='p2';S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}}`);
  h.js(`const p=addPerm(clone(S.perms[0].card),'p2',{});emit({type:'etb',uid:p.uid});newTurn()`);
  h.log('p2 a mis un permanent',iss('p2'));
  h.js(`S.active='p3';S.ts={lifeGained:{},attackers:0,drawn:{},spells:{p3:1}};newTurn()`);h.log('p3 a lancé un sort',iss('p3'),'p4',iss('p4'));
  h.js(`S.active='p2';S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};const p=addPerm({...clone(S.perms[0].card),token:true},'p2',{});emit({type:'etb',uid:p.uid});newTurn()`);
  h.log('p2 jeton seulement',iss('p2'));
  const w=await h.add('Grizzly Bears','battlefield','p4');h.js(`S.perms.find(p=>p.uid===${JSON.stringify(w)}).card.types=['Planeswalker']`);
  h.log('planeswalker de p4',iss('W:'+w));
};
