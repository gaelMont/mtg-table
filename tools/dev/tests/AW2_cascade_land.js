// Averna : terrain exilé par la cascade mis sur le champ de bataille engagé (702.85b), refus, et sans carte à lancer
module.exports=async(W,h)=>{
  const run=async(take,lib)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';pick=null;S.players.forEach(p=>{Z(p.id,'library').length=0;Z(p.id,'exile').length=0});0`);
    await h.add('Averna, the Chaos Bloom','battlefield','p1');
    for(const n of [...lib].reverse())await h.add(n,'library','p1');
    h.js(`S.pending=[{uid:'t9',srcUid:null,srcName:'Sort (cascade)',controller:'p1',ab:{kind:'triggered',text:'Cascade',do:[{do:'cascade',mv:4}]}}];pushPending();resolveTop();0`);
    if(h.js(`!!pick`)){const o=h.js(`pick.qs[pick.i].opts.map(x=>x[1]).join(',')`);h.log('choix :',o);h.js(take?`answer([pick.qs[pick.i].opts[0][0]])`:`answer([])`);}
    h.log('champ :',h.js(`S.perms.map(p=>p.card.name+(p.tapped?' (engagé)':'')).join(', ')`));
    h.log('exil :',h.js(`Z('p1','exile').map(e=>e.card.name).join(',')||'-'`),'; bibliothèque :',h.js(`Z('p1','library').length`));
  };
  h.log('A : prendre');await run(true,['Forest','Lightning Bolt','Island']);
  h.log('B : refuser');await run(false,['Forest','Lightning Bolt','Island']);
  h.log('C : rien à lancer');await run(true,['Forest','Craterhoof Behemoth']);
};
