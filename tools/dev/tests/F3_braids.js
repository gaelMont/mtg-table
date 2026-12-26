// Braids, Conjurer Adept : à chaque entretien, le joueur actif (et lui seul) peut mettre un artefact, créature ou terrain de sa main
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.delayed=[];S.active='p1';S.phase='main1';S.turn=3;for(const p of S.players)for(const z of ['hand','library','graveyard'])p.zones[z]=[];0`);
  // résout la pile ; f(question) renvoie la réponse
  const run=f=>{h.js(`let g=0;while(S.pending.length&&g++<9)pushPending();if(S.stack.length)resolveTop();0`);for(let g=0;g<12&&h.js(`!!(pick&&pick.mode==='choice')`);g++){const q=h.js(`pick.qs[pick.i]`);const a=f(q);h.log(' ? '+q.q.split('.')[0],'['+(q.opts||q.a||[]).map(o=>o[1]).join(', ')+']');h.js(`answer(${JSON.stringify(a)})`);}};
  const names=(p,z)=>h.js(`Z('${p}','${z}').map(e=>e.card.name).sort().join(', ')`)||'-';
  const bf=p=>h.js(`S.perms.filter(x=>x.controller==='${p}').map(x=>x.card.name+(x.tapped?' (engagé)':'')).sort().join(', ')`)||'-';
  await h.add('Braids, Conjurer Adept');
  for(const p of ['p1','p2']){await h.add('Grizzly Bears','hand',p);await h.add('Island','hand',p);await h.add('Shock','hand',p);}
  h.js(`S.active='p2';emit({type:'step',step:'upkeep',player:'p2'},compute(S).X);0`);
  run(q=>[q.opts.find(o=>o[1]==='Grizzly Bears')[0]]);
  h.log('p2 champ :',bf('p2'),'; main :',names('p2','hand'));h.log('p1 main :',names('p1','hand'));
  h.js(`S.active='p1';emit({type:'step',step:'upkeep',player:'p1'},compute(S).X);0`);
  run(q=>[]);
  h.log('p1 refuse ; main :',names('p1','hand'));
};
