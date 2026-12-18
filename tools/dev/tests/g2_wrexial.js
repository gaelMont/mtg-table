// Wrexial, the Risen Deep : lance gratuitement un éphémère ou un rituel du cimetière du joueur blessé, exilé s'il devait aller au cimetière (601.2, 614.1a, 608.2g)
module.exports=async(W,h)=>{
  await h.js(`S.perms=[];S.stack=[];S.pending=[];0`);
  const w=await h.add('Wrexial, the Risen Deep','battlefield','p1');
  const mine=await h.add('Lightning Bolt','graveyard','p1');
  const theirs=await h.add('Divination','graveyard','p2');
  const bear=await h.add('Grizzly Bears','graveyard','p2');
  for(let i=0;i<4;i++)await h.add('Island','library','p1');
  await h.js(`emit({type:'damage',uid:'${w}',src:S.perms.find(p=>p.uid==='${w}'),target:'P:p2',toPlayer:'p2',toCreature:false,combat:true,n:5},compute(S).X);pushPending();0`);
  h.log('cible choisie',await h.js(`S.stack[0].units[0].targets.map(t=>locate(t.slice(2))?.e.card.name).join(',')`));
  const leg=id=>h.js(`(()=>{const so=S.stack[0];const l=legalAny('Z:${id}',so.units[0].tfilter,{name:'Wrexial, the Risen Deep',controller:'p1',types:['Creature'],sub:[],colors:[],kws:[],ev:so.ev},compute(S).X);return l.ok?'légale':'illégale'})()`);
  h.log('sa Divination',await leg(theirs));
  h.log('mon Éclair',await leg(mine));
  h.log('son Grizzly (permanent)',await leg(bear));
  const hand0=await h.js(`Z('p1','hand').length`);
  await h.js(`resolveTop();0`);
  h.log('question',await h.js(`pick&&pick.qs?pick.qs[pick.i].key:'aucune'`));
  await h.js(`answer('yes')`);
  h.log('après oui : pile',await h.js(`S.stack.map(s=>s.name).join(',')||'vide'`));
  h.log('boucle',await h.js(`S.loop?('active, cartes lançables : '+(S.loop.castable||[]).map(id=>locate(id)?.e.card.name).join(',')+', exil à la place : '+!!S.loop.replaceGy):'aucune'`));
  await h.js(`const id=S.loop.castable[0];const l=locate(id);openCheck(l.e.card,'p1','cast',null,0,id);render();doStack();0`);
  h.log('sort lancé sur la pile',await h.js(`S.stack.map(s=>s.name).join(',')`));
  await h.js(`let g=0;while(S.stack.length&&g++<6){resolveTop();}0`);
  h.log('Divination dans le cimetière de p2',await h.js(`Z('p2','graveyard').some(e=>e.card.name==='Divination')?'oui':'non'`));
  h.log('Divination en exil',await h.js(`Z('p2','exile').concat(Z('p1','exile')).some(e=>e.card.name==='Divination')?'oui':'non'`));
  h.log('cartes piochées',await h.js(`Z('p1','hand').length-${hand0}`));
};
