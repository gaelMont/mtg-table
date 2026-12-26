// Haunting Voyage : deux cartes du type choisi au plus, toutes si le sort a été prévu (702.143).
module.exports=async(W,h)=>{
  for(const ft of [false,true]){
    h.js(`S.perms=[];S.stack=[];S.players.forEach(p=>{Z(p.id,'graveyard').length=0;Z(p.id,'hand').length=0;});S.active='p1';S.phase='main1';0`);
    for(let i=0;i<3;i++)await h.add('Grizzly Bears','graveyard','p1');await h.add('Colossal Dreadmaw','graveyard','p1');
    const c=await h.add('Haunting Voyage','hand','p1');
    h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${c}').card,'p1','cast',null,null,'${c}');render();0`);
    h.js(`doStack();0`);h.js(`S.stack[S.stack.length-1].wasForetold=${ft};resolveTop();0`);
    for(let g=0;g<8&&h.js(`!!pick`);g++){const q=h.js(`pick.qs[pick.i]`);h.log(' ?',q.q.replace(/\s+/g,' ').slice(0,60));h.js(`answer(${JSON.stringify(q.opts?q.opts.filter(o=>/Bear/.test(o[1])).slice(0,q.pickN||1).map(o=>o[0]):'Bear')})`);}
    h.log(ft?'prévu':'normal','champ',h.js(`S.perms.map(p=>p.card.name).join(',')`));
  }
  // chemin réel : carte prévue lancée depuis l'exil, le moteur note que le sort a été prévu
  h.js(`S.perms=[];S.stack=[];0`);await h.add('Haunting Voyage','exile','p1');
  h.js(`{const e=Z('p1','exile').find(x=>x.card.name==='Haunting Voyage');e.foretold=true;e.foretoldTurn=S.turn-1;openCheck(e.card,'p1','cast',null,null,e.id);render();doStack();}0`);
  h.log('sort prévu noté',h.js(`!!S.stack.find(x=>x.name==='Haunting Voyage')?.wasForetold`));
};
