// Barbed Sextant : capacité de mana avec coût ({1}, {T}, sacrifice) et capacité différée (603.7) : pioche au début de l'entretien du prochain tour
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.emblems=[];S.active='p1';S.phase='main1';S.turn=3;0`);
  const u=await h.add('Barbed Sextant','battlefield','p1');
  h.js(`S.perms.forEach(p=>{p.summoningSick=false;p.enteredTurn=1});for(const k of Object.keys(poolOf('p1')))delete poolOf('p1')[k];poolAdd('p1','G','',1);0`);
  const pool=()=>h.js(`JSON.stringify(Object.fromEntries(Object.entries(poolOf('p1')).filter(([k,v])=>v)))`);
  const hand=()=>h.js(`Z('p1','hand').length`);
  const h0=hand();
  h.log('réserve avant :',pool());
  h.js(`doManaAb('${u}',0,['R']);0`);
  h.log('réserve après :',pool());
  h.log('Sextant sur le champ de bataille :',h.js(`S.perms.some(p=>p.uid==='${u}')`));
  h.log('Sextant au cimetière :',h.js(`Z('p1','graveyard').some(e=>e.card.name==='Barbed Sextant')`));
  h.log('capacités différées :',h.js(`S.delayed.length`),'; cartes en main :',hand()-h0);
  // début de l'entretien du tour suivant (de l'adversaire) : p1 pioche
  h.js(`S.turn=4;S.active='p2';fireDelayed('upkeep');let g=0;while((S.pending.length||S.stack.length)&&g++<6){if(S.pending.length)pushPending();else resolveTop();}0`);
  h.log('après l\'entretien suivant : cartes piochées',hand()-h0,'; différées restantes',h.js(`S.delayed.length`));
};
