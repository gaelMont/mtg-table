// Entourage of Trest : bloque une créature de plus seulement si son contrôleur est le monarque (509.1a)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.monarch=null;0`);
  const a1=await h.add('Grizzly Bears','battlefield','p1');
  const a2=await h.add('Hill Giant','battlefield','p1');
  const e=await h.add('Entourage of Trest','battlefield','p2');
  h.js(`S.active='p1';S.phase='attack';ensureCombat();S.combat.attackers['${a1}']='p2';S.combat.attackers['${a2}']='p2';0`);
  const ex=()=>h.js(`compute(S).X.objs['${e}'].blockExtra||0`);
  const iss=()=>h.js(`(()=>{blkSel={['${e}']:'${a1}'};blkSel2={['${e}']:['${a2}']};const X=compute(S).X;R.X=X;return blockIssues(X).length?'refusé':'permis'})()`);
  h.log('sans monarque : blockExtra',ex(),'double blocage',iss());
  h.js(`S.monarch='p1';0`);
  h.log('p1 monarque : blockExtra',ex(),'double blocage',iss());
  h.js(`S.monarch='p2';0`);
  h.log('p2 monarque : blockExtra',ex(),'double blocage',iss());
};
