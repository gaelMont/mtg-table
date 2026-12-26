// Boreas Charger : adversaire avec plus de terrains, Plaines = différence (une engagée au combat, le reste en main)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.delayed=[];S.active='p1';S.phase='main1';S.turn=3;for(const p of S.players)for(const z of ['hand','library','graveyard'])p.zones[z]=[];0`);
  // résout la pile ; f(question) renvoie la réponse
  const run=f=>{h.js(`let g=0;while(S.pending.length&&g++<9)pushPending();if(S.stack.length)resolveTop();0`);for(let g=0;g<12&&h.js(`!!(pick&&pick.mode==='choice')`);g++){const q=h.js(`pick.qs[pick.i]`);const a=f(q);h.log(' ? '+q.q.split('.')[0],'['+(q.opts||q.a||[]).map(o=>o[1]).join(', ')+']');h.js(`answer(${JSON.stringify(a)})`);}};
  const names=(p,z)=>h.js(`Z('${p}','${z}').map(e=>e.card.name).sort().join(', ')`)||'-';
  const bf=p=>h.js(`S.perms.filter(x=>x.controller==='${p}').map(x=>x.card.name+(x.tapped?' (engagé)':'')).sort().join(', ')`)||'-';
  const go=async(mine,his)=>{
    h.js(`S.perms=[];S.pending=[];S.stack=[];for(const p of S.players)for(const z of ['hand','library','graveyard'])p.zones[z]=[];0`);
    const u=await h.add('Boreas Charger');
    for(let i=0;i<mine;i++)await h.add('Forest','battlefield','p1');
    for(let i=0;i<his;i++)await h.add('Forest','battlefield','p2');
    for(let i=0;i<4;i++)await h.add('Plains','library','p1');await h.add('Island','library','p1');
    h.js(`S.pending=[];emit({type:'leaves',uid:'${u}',obj:compute(S).X.objs['${u}']},compute(S).X);S.perms=S.perms.filter(p=>p.uid!=='${u}');0`);
    run(q=>q.a?[q.a[0][0]].flat()[0]:q.opts.slice(0,q.pickN).map(o=>o[0]));
    h.log(mine,'contre',his,': champ',bf('p1').replace(/Forest(, )?/g,'')||'-','; main',names('p1','hand'),'; biblio',h.js(`Z('p1','library').length`));
  };
  await go(1,4);await go(2,3);await go(3,3);
};
