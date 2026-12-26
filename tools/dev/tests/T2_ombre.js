// Shifting Shadow : à ton entretien, détruit la créature enchantée, révèle jusqu'à une créature, l'attache à la nouvelle (701.3a)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.emblems=[];pick=null;S.active='p1';S.phase='upkeep';S.turn=4;for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];}0`);
  const a=await h.add('Grizzly Bears');const s=await h.jsa(`const p=addPerm(clone(await dbCard('Shifting Shadow')),'p1');p.attachedTo='${a}';render();return p.uid`);
  await h.add('Forest','library');await h.add('Hill Giant','library');
  h.log('hâte :',h.js(`compute(S).X.objs['${a}'].abilities.some(x=>x.name==='Haste')`));
  const run=()=>h.js(`emit({type:'step',step:'upkeep',player:'p1'});pushPending();for(let i=0;i<6&&pick;i++)answer([pick.qs[pick.i].opts[0][0]]);while(S.stack.length&&!pick)resolveTop();render();0`);
  const st=()=>h.js(`S.perms.map(p=>p.card.name+(p.attachedTo?' sur '+S.perms.find(q=>q.uid===p.attachedTo)?.card.name:'')).join(', ')+' | cim: '+Z('p1','graveyard').map(e=>e.card.name).join(',')+' | bib: '+Z('p1','library').map(e=>e.card.name).join(',')`);
  run();h.log(st());
  run();h.log('sans créature dans la bibliothèque :',st());
};
