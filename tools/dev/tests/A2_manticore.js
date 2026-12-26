// Heart-Piercer Manticore : sacrifice facultatif puis capacité réflexive (603.12) avec la force de la créature sacrifiée.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const d=await h.add('Colossal Dreadmaw','battlefield','p1');
  const m=await h.add('Heart-Piercer Manticore','hand','p1');
  const l0=h.js(`P_('p2').life`);
  h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${m}').card,'p1','cast',null,null,'${m}');render();doStack();resolveTop();pushPending();resolveTop();0`);
  h.js(`answer('yes')`);h.js(`if(pick)answer(['${d}']);0`);
  h.log('en attente',h.js(`S.pending.length`));
  h.js(`S.pending[0].sel=['P:p2'];pushPending();resolveTop();0`);
  h.log('champ',h.js(`S.perms.map(p=>p.card.name).join(',')`),'blessures à p2',l0-h.js(`P_('p2').life`));
};
