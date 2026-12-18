// Stormtide Leviathan : les créatures sans vol ni parcours des îles ne peuvent pas attaquer (508.1d, 702.14).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='combat';S.turn=5;0`);
  for(const n of ['Stormtide Leviathan','Grizzly Bears','Wind Drake','Wrexial, the Risen Deep'])await h.add(n,'battlefield','p1');
  h.js(`S.perms.forEach(p=>{p.enteredTurn=1;p.tapped=false});0`);
  const can=n=>h.js(`(()=>{const p=S.perms.find(x=>x.card.name==='${n}');const X=compute(S).X;const r=canAttack(p,X.objs[p.uid],X);return r.length?'non ('+r.length+')':'oui'})()`);
  for(const n of ['Stormtide Leviathan','Grizzly Bears','Wind Drake','Wrexial, the Risen Deep'])h.log(' '+n+' peut attaquer :',await can(n));
  h.js(`S.perms=S.perms.filter(x=>x.card.name!=='Stormtide Leviathan');0`);
  h.log(' sans Leviathan, Grizzly Bears peut attaquer :',await can('Grizzly Bears'));
};
