// Guided Passage : un adversaire choisit une créature, un terrain et une carte ni créature ni terrain ; une catégorie absente est ignorée.
module.exports=async(W,h)=>{
  const run=async(lib)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p,z).length=0;});S.active='p1';S.phase='main1';0`);
    for(const n of lib)await h.add(n,'library','p1');
    const id=await h.add('Guided Passage','hand','p1');
    h.js(`const e=Z('p1','hand').find(x=>x.id==='${id}');openCheck(e.card,'p1','cast',null,null,e.id);render();doStack();resolveTop();0`);
    let g=0;while(h.js(`!!pick&&pick.mode==='choice'`)&&g++<8){const q=h.js(`pick.qs[pick.i]`);h.log(' ?',q.q.replace(/ \(608.*/,''),'->',(q.opts||[]).map(o=>o[1]).join('/'));h.js(`answer(${JSON.stringify([q.opts[q.opts.length-1][0]])})`);}
    h.log('main',h.js(`Z('p1','hand').map(e=>e.card.name).sort().join(',')`),'biblio',h.js(`Z('p1','library').length`));
  };
  await run(['Grizzly Bears','Goblin Piker','Forest','Island','Shock','Mind Stone','Swamp']);
  await run(['Dryad Arbor','Grizzly Bears','Forest']);
  await run([]);
};
