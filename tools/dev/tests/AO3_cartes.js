// Desolation Angel (kick ou non), Depopulate (pioche puis destruction), Deep-Sea Kraken (suspendue, 702.62, 603.4).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.players.forEach(p=>{for(const z of ['hand','graveyard','exile','library'])Z(p.id,z).length=0});S.active='p1';S.phase='main1';0`);
  const run=()=>h.js(`for(let g=0;g<8&&(S.pending.length||S.stack.length);g++){if(S.pending.length)pushPending();else resolveTop();}0`);
  const names=()=>h.js(`S.perms.map(p=>p.controller+':'+p.card.name).sort().join(', ')`);
  for(const kicked of [false,true]){
    reset();await h.add('Forest','battlefield','p1');await h.add('Island','battlefield','p2');
    await h.jsa(`addPerm(await dbCard('Desolation Angel'),'p1',{kicked:${kicked}});return 0`);
    if(!h.js(`S.pending.length`))h.js(`emit({type:'etb',uid:S.perms.find(p=>p.card.name==='Desolation Angel').uid},compute(S).X);0`);
    run();h.log('ange kick',kicked,'reste :',names());
  }
  reset();for(let p of ['p1','p2','p3'])for(let i=0;i<2;i++)await h.add('Grizzly Bears','library',p);
  await h.add('Grizzly Bears','battlefield','p1');await h.add('Fusion Elemental','battlefield','p2');await h.add('Fusion Elemental','battlefield','p2');await h.add('Forest','battlefield','p3');
  const d=await h.add('Depopulate','hand','p1');
  h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${d}').card,'p1','cast',null,0,'${d}');pick.autopay=false;render();doStack();0`);
  run();h.log('dépeuplement mains',h.js(`['p1','p2','p3'].map(p=>Z(p,'hand').length).join('/')`),'reste :',names());
  reset();await h.add('Deep-Sea Kraken','exile','p1');
  h.js(`const e=Z('p1','exile')[0];e.suspended=true;e.time=2;0`);
  const cast=p=>h.js(`emit({type:'cast',player:'${p}',card:{name:'Shock',types:['Instant']},types:['Instant']},compute(S).X);0`);
  const t=()=>h.js(`Z('p1','exile')[0].time+' déclenchements '+S.pending.length`);
  cast('p1');h.log('kraken, mon sort : marqueurs',t());
  cast('p2');h.log('sort adverse : marqueurs',t());run();h.log('résolu : marqueurs',t());
  cast('p2');cast('p3');h.log('deux sorts, deux déclenchements, marqueurs',t());run();h.log('résolu : marqueurs',t(),'prête',h.js(`!!Z('p1','exile')[0].suspendReady`));
  cast('p2');h.log('à 0, plus suspendue : déclenchements',h.js(`S.pending.length`));
};
