// Borderland Explorer : chacun peut défausser ; seuls ceux qui l'ont fait cherchent un terrain de base
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.delayed=[];S.active='p1';S.phase='main1';S.turn=3;for(const p of S.players)for(const z of ['hand','library','graveyard'])p.zones[z]=[];0`);
  // résout la pile ; f(question) renvoie la réponse
  const run=f=>{h.js(`let g=0;while(S.pending.length&&g++<9)pushPending();if(S.stack.length)resolveTop();0`);for(let g=0;g<12&&h.js(`!!(pick&&pick.mode==='choice')`);g++){const q=h.js(`pick.qs[pick.i]`);const a=f(q);h.log(' ? '+q.q.split('.')[0],'['+(q.opts||q.a||[]).map(o=>o[1]).join(', ')+']');h.js(`answer(${JSON.stringify(a)})`);}};
  const names=(p,z)=>h.js(`Z('${p}','${z}').map(e=>e.card.name).sort().join(', ')`)||'-';
  const bf=p=>h.js(`S.perms.filter(x=>x.controller==='${p}').map(x=>x.card.name+(x.tapped?' (engagé)':'')).sort().join(', ')`)||'-';
  const go=async who=>{
    h.js(`S.perms=[];S.pending=[];S.stack=[];for(const p of S.players)for(const z of ['hand','library','graveyard'])p.zones[z]=[];0`);
    for(const p of ['p1','p2']){await h.add('Shock','hand',p);await h.add('Forest','library',p);}
    const u=await h.add('Borderland Explorer');h.js(`S.pending=[];emit({type:'etb',uid:'${u}'},compute(S).X);0`);
    run(q=>{const p=q.q.startsWith('Toi')||/: Toi /.test(q.q)?'p1':'p2';const search=/biblioth|cherche/i.test(q.q);return search||who.includes(q.key.split(':').pop())?q.opts.slice(0,1).map(o=>o[0]):[];});
    for(const p of ['p1','p2'])h.log(' défaussent',who.join('+')||'personne',p,': main',names(p,'hand'),'; cimetière',names(p,'graveyard'));
  };
  await go(['p2']);await go(['p1','p2']);await go([]);
};
