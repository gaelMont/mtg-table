// Akron Legionnaire : sauf les créatures nommées Akron Legionnaire et les créatures-artefacts, tes créatures ne peuvent pas attaquer (508.1d).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='combat';S.turn=5;0`);
  await h.add('Akron Legionnaire','battlefield','p1');
  await h.add('Akron Legionnaire','battlefield','p1');
  await h.add('Grizzly Bears','battlefield','p1');
  await h.add('Ornithopter','battlefield','p1');
  await h.add('Grizzly Bears','battlefield','p2');
  h.js(`S.perms.forEach(p=>{p.enteredTurn=1;p.tapped=false});0`);
  const can=(n,c)=>h.js(`(()=>{const p=S.perms.find(x=>x.card.name==='${n}'&&x.controller==='${c}');const X=compute(S).X;const r=canAttack(p,X.objs[p.uid],X);return r.length?'non':'oui'})()`);
  h.log(' Akron Legionnaire :',await can('Akron Legionnaire','p1'));
  h.log(' Grizzly Bears (toi) :',await can('Grizzly Bears','p1'));
  h.log(' Ornithopter (artefact) :',await can('Ornithopter','p1'));
  h.js(`S.active='p2';0`);
  h.log(' Grizzly Bears (adversaire) :',await can('Grizzly Bears','p2'));
};
