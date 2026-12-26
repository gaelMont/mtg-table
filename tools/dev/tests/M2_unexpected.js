// Unexpected Results : terrain mis sur le champ de bataille et sort renvoyé en main ; non-terrain lançable gratuitement
module.exports=async(W,h)=>{
  const run=async(n,yes)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';for(const z of ['library','hand','graveyard'])Z('p1',z).length=0;0`);
    await h.add(n,'library','p1');
    const c=await h.add('Unexpected Results','hand','p1');
    h.js(`openCheck(Z('p1','hand')[0].card,'p1','cast',null,null,'${c}');render();doStack();resolveTop();0`);
    for(let g=0;g<4&&h.js(`!!pick`);g++){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?(yes?[q.opts[0][0]]:[]):yes?'yes':'no')})`);}
    const z=q=>h.js(`Z('p1','${q}').map(e=>e.card.name).join(',')`)||'vide';
    h.log(n,yes?'oui':'non','| terrain posé',h.js(`S.perms.length`),'| main',z('hand'),'| cimetière',z('graveyard'),'| lancer',h.js(`S.loop?(S.loop.castable||[]).length:0`));
  };
  await run('Forest',true);await run('Forest',false);await run('Grizzly Bears',true);
};
