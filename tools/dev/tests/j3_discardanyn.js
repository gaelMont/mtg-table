// Nantuko Cultivator : défausse facultative d'un nombre quelconque de terrains, autant de marqueurs +1/+1 et de cartes piochées
module.exports=async(W,h)=>{
  const run=async(k)=>{
    h.js(`S.players.find(p=>p.id==='p1').zones.hand=[];S.stack=[];S.pending=[];0`);
    for(const n of ['Forest','Forest','Mountain','Lightning Bolt'])await h.add(n,'hand','p1');
    const lib0=+h.js(`Z('p1','library').length`);
    await h.jsa(`const c=await dbCard('Nantuko Cultivator');const p=addPerm(clone(c),'p1',{enteredTurn:S.turn});S.pending=[];S.stack=[];emit({type:'etb',uid:p.uid},compute(S).X);return 1`);
    h.js(`pushPending();0`);
    h.js(`resolveTop();0`);
    let g=0;while(h.js(`!!pick`)&&g++<4){h.js(`const q=pick.qs[pick.i];const N=${k};answer(q.opts.filter(o=>/Forest|Mountain/.test(o[1])).slice(0,N).map(o=>o[0]));0`);}
    let g2=0;while(h.js(`S.stack.length`)&&g2++<4){h.js(`resolveTop();0`);}
    h.log(`défausse ${k} : `+h.js(`(()=>{const p=S.perms.find(x=>x.card.name==='Nantuko Cultivator');const r='marqueurs '+(p.counters&&p.counters['+1/+1']||0)+' ; cimetière '+Z('p1','graveyard').length+' ; main '+Z('p1','hand').length+' ; bibliothèque '+(${lib0}-Z('p1','library').length)+' en moins';S.perms=S.perms.filter(x=>x!==p);S.players.find(q=>q.id==='p1').zones.graveyard=[];return r})()`));
  };
  await run(0);await run(2);await run(3);
};
