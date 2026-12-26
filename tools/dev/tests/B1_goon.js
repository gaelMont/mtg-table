// Goblin Goon : attaque ou bloque seulement avec plus de créatures que l'autre joueur (508.1c, 509.1b)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.turn=3;0`);
  const g=await h.add('Goblin Goon','battlefield','p1');
  const b=await h.add('Grizzly Bears','battlefield','p2');
  const why=()=>h.js(`canBlock(S.perms.find(p=>p.uid==='${g}'),compute(S).X.objs['${g}'],compute(S).X.objs['${b}'],compute(S).X).join(' ; ')||'aucune'`);
  const atk=()=>h.js(`S.active='p1';S.phase='attack';atkSel={'${g}':'p2'};exSel={};attackIssues(compute(S).X).length?'interdit':'permis'`);
  const blk=()=>h.js(`S.active='p2';canBlock(S.perms.find(p=>p.uid==='${g}'),compute(S).X.objs['${g}'],compute(S).X.objs['${b}'],compute(S).X).length?'interdit':'permis'`);
  h.log('raison 1 contre 1',await why());
  h.log('1 contre 1, attaque',await atk(),'blocage',await blk());
  await h.add('Runeclaw Bear','battlefield','p1');
  h.log('2 contre 1, attaque',await atk(),'blocage',await blk());
  h.log('refus restant',await why());
};
