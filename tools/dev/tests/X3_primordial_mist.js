// Primordial Mist : exiler face visible un permanent face cachée (coût) donne le droit de jouer la carte ce tour-ci.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';Z('p1','library').length=0;render();0`);
  const m=await h.add('Primordial Mist','battlefield','p1');
  await h.add('Lightning Bolt','library','p1');
  h.js(`const e=takeCard(Z('p1','library')[0].id);const p=cardToBattlefield(e.e,'p1',manifestOpts(e.e.card));render();0`);
  h.js(`openCheck(null,null,'ability','${m}',0);pick.xs={0:[S.perms.find(p=>p.faceDown).uid]};render();0`);
  for(let i=0;i<6&&h.js(`!!pick&&!!pick.qs&&pick.i<pick.qs.length`);i++){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'y')})`);}
  h.js(`doStack();resolveTop();render();0`);
  const ex=()=>h.js(`Z('p1','exile').map(e=>e.card.name).join(',')`);
  h.log('exil',ex(),'| faces cachées',h.js(`S.perms.filter(p=>p.faceDown).length`));
  const perm=()=>h.js(`(()=>{const e=Z('p1','exile')[0];return e?!!permission(e.card,e.id,'exile','p1'):'-'})()`);
  h.log('jouable',perm(),'| par p2',h.js(`(()=>{const e=Z('p1','exile')[0];return !!permission(e.card,e.id,'exile','p2')})()`));
  h.js(`S.emblems=S.emblems.filter(e=>e.duration!=='eot');S.turn++;render();0`);
  h.log('après le tour',perm());
};
