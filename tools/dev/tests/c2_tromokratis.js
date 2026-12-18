// Tromokratis : ne peut être bloquée que si toutes les créatures du défenseur la bloquent (509.1b) ; épreuve de mauvais sort sauf en combat.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='attack';0`);
  const tr=await h.add('Tromokratis','battlefield','p1');
  const b1=await h.add('Grizzly Bears','battlefield','p2');
  const b2=await h.add('Hill Giant','battlefield','p2');
  const iss=(sel)=>h.js(`(()=>{ensureCombat();S.combat.attackers={};S.combat.attackers['${tr}']='p2';blkSel=${JSON.stringify(sel)};blkSel2={};const X=compute(S).X;R.X=X;return blockIssues(X).map(x=>x.replace(/ \\(.*$/,'')).join(' | ')||'aucun'})()`);
  const hex=()=>h.js(`(()=>{const X=compute(S).X;const o=X.objs['${tr}'];return hasKw(o,'Hexproof')?'oui':'non'})()`);
  h.log('hors combat, épreuve :',h.js(`S.combat=null;(()=>{const X=compute(S).X;return hasKw(X.objs['${tr}'],'Hexproof')?'oui':'non'})()`));
  h.log('attaque, épreuve :',h.js(`ensureCombat();S.combat.attackers['${tr}']='p2';(()=>{const X=compute(S).X;return hasKw(X.objs['${tr}'],'Hexproof')?'oui':'non'})()`));
  h.log('aucun blocage :',await iss({}));
  h.log('un seul bloqueur :',await iss({[b1]:tr}));
  h.log('tous bloquent :',await iss({[b1]:tr,[b2]:tr}));
  h.js(`S.perms.find(p=>p.uid==='${b2}').tapped=true;0`);
  h.log('une créature engagée, bloque avec l\'autre :',await iss({[b1]:tr}));
  h.log('toutes désignées, dont l\'engagée :',await iss({[b1]:tr,[b2]:tr}));
};
