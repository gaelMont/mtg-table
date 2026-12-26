// Radiant Scrollwielder : lien de vie des éphémères/rituels, exil au hasard à l'entretien, sort lancé ainsi exilé même contré (614.1a).
module.exports=async(W,h)=>{
  const fresh=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';for(const p of S.players){Z(p.id,'graveyard').length=0;Z(p.id,'exile').length=0;Z(p.id,'hand').length=0;p.life=40;}0`);
  const run=()=>h.js(`for(let i=0;i<6;i++){pushPending();if(pick){answer([pick.qs[pick.i].opts[0][0]]);continue;}if(S.stack.length)resolveTop();}0`);
  const cast=(id,zone)=>h.js(`openCheck(Z('p1','${zone}').find(e=>e.id==='${id}').card,'p1','cast',null,null,'${id}');pick.sel={'0':['P:p2']};S.players.find(p=>p.id==='p1').pool={W:0,U:0,B:0,R:5,G:0,C:0};render();doStack();0`);
  const zones=()=>h.js(`['graveyard','exile'].map(z=>z+':'+Z('p1',z).map(e=>e.card.name).join(',')).join(' ')`);
  const life=()=>h.js(`S.players.map(p=>p.life).slice(0,2).join('/')`);
  const upkeep=async()=>{h.js(`S.turn=(S.turn||1)+1;S.active='p1';enterStep('upkeep');0`);run();h.js(`S.phase='main1';render();0`);};
  fresh();await h.add('Radiant Scrollwielder');
  const b=await h.add('Lightning Bolt','hand');cast(b,'hand');run();h.log('lien de vie, PV',life(),zones());
  fresh();await h.add('Radiant Scrollwielder');await h.add('Lightning Bolt','graveyard');await h.add('Grizzly Bears','graveyard');
  await upkeep();h.log('entretien',zones());
  let ex=h.js(`Z('p1','exile')[0].id`);
  h.log('permission',h.js(`!!permission(Z('p1','exile')[0].card,'${ex}','exile','p1')`));
  cast(ex,'exile');run();h.log('résolu : PV',life(),zones());
  fresh();await h.add('Radiant Scrollwielder');await h.add('Lightning Bolt','graveyard');await upkeep();
  ex=h.js(`Z('p1','exile')[0].id`);cast(ex,'exile');h.js(`logm(counterObj(S.stack[S.stack.length-1].uid,undefined,'p2'));0`);h.log('contré',zones());
  fresh();await h.add('Radiant Scrollwielder');await h.add('Lightning Bolt','graveyard');await upkeep();
  ex=h.js(`Z('p1','exile')[0].id`);h.js(`S.turn++;enterStep('cleanup');0`);h.js(`S.emblems=S.emblems.filter(e=>!(e.duration==='eot'&&e.turn<S.turn));0`);
  h.log('tour suivant, permission',h.js(`!!permission(Z('p1','exile')[0].card,'${ex}','exile','p1')`));
};
