// Une obligation d'attaquer n'impose jamais de payer un coût d'attaque (508.1d).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='combat';pick=null;0`);
  const b=await h.add('Grizzly Bears','battlefield','p1');h.js(`S.turn+=2;S.perms[0].sick=false;0`);
  const o=h.js(`opps('p1')`);
  const iss=sel=>h.js(`(()=>{atkSel=${sel};const r=attackIssues(compute(S).X);atkSel={};return r.map(x=>x.replace(/Grizzly Bears/,'Ours')).join(' ; ')||'rien'})()`);
  const oblige=(d)=>h.js(`{const p=S.perms.find(x=>x.uid==='${b}');p.mustAttack=${d?`'${d}'`:'null'};p.mustAttackTurn=S.turn;}0`);
  oblige(o[0]);h.log('sans coût, pas attaqué :',iss('{}'));
  for(const q of o)await h.add('Ghostly Prison','battlefield',q);
  h.log('taxe partout, pas attaqué :',iss('{}'));
  oblige(null);
  await h.add('Grand Melee','battlefield','p1');
  h.log('« attaque si possible » avec taxe :',iss('{}'));
  h.js(`S.perms=S.perms.filter(p=>p.card.name!=='Ghostly Prison');0`);
  h.log('« attaque si possible » sans taxe :',iss('{}'));
};
