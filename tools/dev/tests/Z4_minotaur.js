// Karplusan Minotaur : entretien cumulatif « lancez une pièce », déclencheurs gagné / perdu (702.24a, 705.1).
module.exports=async(W,h)=>{
  h.js('S.perms=[];0');
  const m=await h.add('Karplusan Minotaur');
  h.js(`S.active='p1';S.phase='upkeep';S.perms[0].counters.age=2;Math.random=(()=>{let i=0;return()=>[0.1,0.9,0.1][i++%3];})();emit({type:'step',step:'upkeep',player:'p1'},compute(S).X);pushPending();resolveTop();0`);
  h.js(`answer('paid');0`);
  h.log('âge',h.js(`S.perms[0].counters.age`),'| en attente :',h.js(`S.pending.map(t=>t.ab.on.event+(t.ab.targetBy?' (adversaire)':'')).sort().join(', ')`));
  h.js(`for(const t of S.pending)t.sel=['P:p2'];pushPending();let g=0;while(S.stack.length&&g++<9)resolveTop();0`);
  h.log('PV p2',h.js(`P_('p2').life`),'| Minotaur présent',h.js(`S.perms.some(p=>p.uid==='${m}')`));
};
