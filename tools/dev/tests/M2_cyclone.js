// Unpredictable Cyclone : la pioche du cyclage d'une carte non-terrain est remplacée (614.1a) ; un terrain cyclé pioche normalement
module.exports=async(W,h)=>{
  const run=async(cyc,lib)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';for(const z of ['library','hand','graveyard','exile'])Z('p1',z).length=0;0`);
    await h.add('Unpredictable Cyclone','battlefield','p1');await h.add('Mountain','battlefield','p1');await h.add('Mountain','battlefield','p1');await h.add('Mountain','battlefield','p1');
    for(const n of lib)await h.add(n,'library','p1');
    const id=await h.add(cyc,'hand','p1');
    h.js(`const l=locate('${id}');openCheck(l.e.card,'p1','zact',null,0,'${id}');render();doStack();pushPending();0`);
    h.js(`let g=0;while(S.stack.length&&!S.loop&&g++<4)resolveTop();0`);
    const z=q=>h.js(`Z('p1','${q}').map(e=>e.card.name).join(',')`);
    h.log(cyc,'| main',z('hand'),'| exil',z('exile'),'| lancer',h.js(`S.loop?(S.loop.castable||[]).map(i=>locate(i).e.card.name).join(','):'rien'`));
    if(h.js(`!!S.loop`)){h.js(`loopEnd('fin');0`);h.log('après refus : exil',z('exile')||'vide','| biblio',h.js(`Z('p1','library').map(e=>e.card.name).sort().join(',')`));}
  };
  await run('Unpredictable Cyclone',['Mountain','Grizzly Bears','Seal of Fire','Forest']);
  await run('Forgotten Cave',['Grizzly Bears','Forest']);
};
