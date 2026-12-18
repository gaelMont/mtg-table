// Sky Hussar : prévision, depuis la main, pendant ton entretien seulement, en engageant 2 créatures blanches et/ou bleues dégagées (702.57, 602.5b).
module.exports=async(W,h)=>{
  const go=async(ph)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];pick=null;for(const z of ['hand','library'])Z('p1',z).length=0;S.active='p1';S.phase='${ph}';0`);
    await h.add('Plains','library','p1');
    const u=[await h.add('Savannah Lions','battlefield','p1'),await h.add('Mulldrifter','battlefield','p1'),await h.add('Grizzly Bears','battlefield','p1')];
    const id=await h.add('Sky Hussar','hand','p1');
    h.js(`const l=locate('${id}');openCheck(l.e.card,'p1','zact',null,0,'${id}');render();0`);
    const tm=h.js(`timing(pick.card,pick.player,pick.kind,pick.act,pick.srcUid).ok`);
    const cands=h.js(`xCheck(pick.act.extra[0],0,pick,R.X).opts.map(o=>o[1]).sort().join(',')`);
    h.log(ph,': timing',tm?'ok':'refusé','; engageables',cands);
    h.js(`pick.xs={'0':${JSON.stringify([u[0],u[1]])}};render();0`);
    const ok=h.js(`xCheck(pick.act.extra[0],0,pick,R.X).ok`);
    if(tm&&ok){h.js(`doStack();let k=0;while((S.stack.length||S.pending.length)&&k++<6){pushPending();resolveTop();}0`);}
    h.log('  résultat : main',h.js(`Z('p1','hand').map(e=>e.card.name).join(',')`),'; engagées',h.js(`S.perms.filter(p=>p.tapped).map(p=>p.card.name).sort().join(',')`));
  };
  await go('main1');
  await go('upkeep');
  h.js(`pick=null;S.stack=[];S.pending=[];for(const p of S.perms)p.tapped=false;const l=Z('p1','hand').find(e=>e.card.name==='Sky Hussar');openCheck(l.card,'p1','zact',null,0,l.id);0`);
  h.log('2e fois le même tour : timing',h.js(`timing(pick.card,pick.player,pick.kind,pick.act,pick.srcUid).ok`)?'ok':'refusé');
};
