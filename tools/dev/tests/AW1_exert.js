// Battlefield Scavenger : « chaque fois que vous épuisez une créature » (soi-même ou une autre).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const s=await h.add('Battlefield Scavenger','battlefield','p1');
  await h.add('Plains','hand','p1');await h.add('Forest','library','p1');
  h.js(`S.turn=3;for(const p of S.perms){p.ctlSince={p1:0};}S.phase='bcombat';render();atkSel={'${s}':'p2'};exSel={'${s}':1};declareAttackers();render();0`);
  h.log('épuisé :',h.js(`!!S.perms.find(p=>p.uid==='${s}').noUntapNext`));
  h.log('déclencheurs :',h.js(`S.stack.concat(S.pending||[]).map(x=>x.name||x.srcName).join(' | ')`));
};
