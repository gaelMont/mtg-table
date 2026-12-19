// Lupine Prototype : ne peut attaquer ni bloquer sauf si un joueur n'a aucune carte en main (508.1c, 509.1b)
module.exports=async(W,h)=>{
  const u=await h.add('Lupine Prototype','battlefield','p1');
  await h.js(`S.perms.find(p=>p.uid==='${u}').sick=false;0`);
  const st=()=>h.js(`(()=>{const X=compute(S).X;const p=S.perms.find(q=>q.uid==='${u}');const a=canAttack(p,X.objs['${u}'],X).filter(s=>/Lupine/.test(s)).length?'bloquée':'libre';const b=rulesOf(X,['cantAttackBlock']).length;return 'main p1='+Z('p1','hand').length+' p2='+Z('p2','hand').length+' : attaque '+a+', règle active '+b})()`);
  h.js(`S.players.forEach(p=>{Z(p.id,'hand').length=0});0`);
  h.log('aucune main',await st());
  await h.add('Island','hand','p1');await h.add('Island','hand','p2');
  h.log('mains pleines',await st());
  h.js(`Z('p2','hand').length=0;0`);
  h.log('main de p2 vide',await st());
};
