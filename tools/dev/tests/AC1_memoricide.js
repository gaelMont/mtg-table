// Memoricide : nom non-terrain, cimetière, main et bibliothèque exilés ; une carte scindée a ses deux noms (709.4a).
module.exports=async(W,h)=>{
  const go=async(nm)=>{h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';for(const p of S.players)for(const z of ['hand','library','graveyard','exile'])Z(p.id,z).length=0;render();0`);
    for(const [n,z] of [['Fire','hand'],['Fire','library'],['Fire','graveyard'],['Grizzly Bears','library'],['Forest','hand'],['Forest','library']])await h.add(n,z,'p2');
    const s=await h.add('Memoricide','hand','p1');
    await h.jsa(`const c=Z('p1','hand')[0].card;const l=takeCard('${s}');const so={uid:'s'+(S.nextId++),kind:'spell',name:c.name,card:c,controller:'p1',src:{controller:'p1',colors:['B'],types:['Sorcery']},units:[{...c.spell,targets:['P:p2'],tfilter:c.spell.target}],params:{}};S.stack.push(so);`);
    h.js(`resolveTop();0`);
    for(let g=0;g<8&&h.js(`!!pick?.qs`);g++){const q=h.js(`pick.qs[pick.i]`);const v=q.input?nm:q.opts.slice(0,q.pickN||1).map(o=>o[0]);h.js(`answer(${JSON.stringify(v)})`);}
    h.log(nm,':',h.js(`['hand','library','graveyard','exile'].map(z=>z+' ['+Z('p2',z).map(e=>e.card.name).sort().join(',')+']').join(' ')`));};
  await go('Fire');await go('Ice');await go('Forest');
};
