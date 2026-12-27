// Biting-Palm Ninja : marqueur menace à l'arrivée ; blessures de combat : retrait facultatif puis capacité réflexive (603.12).
module.exports=async(W,h)=>{
  const answerAll=(yes)=>{let n=0;while(h.js(`!!pick`)&&n++<5){const q=h.js(`pick.qs?pick.qs[pick.i||0]:null`);if(!q)break;const O=q.opts||q.a;h.log('  question :',q.q.slice(0,90),'|',O.map(o=>o[1]).join(', '));const o=yes?O[0]:O[O.length-1];h.js(`answer(${JSON.stringify(q.pickN?[o[0]]:o[0])})`);}};
  const run=async yes=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.combat=null;pick=null;S.active='p1';S.phase='damage';for(const z of ['hand','exile'])P_('p2').zones[z]=[];0`);
    await h.add('Forest','hand','p2');await h.add('Hill Giant','hand','p2');
    await h.jsa(`cardToBattlefield({id:'c'+(S.nextId++),card:clone(await dbCard('Biting-Palm Ninja'))},'p1');return 1`);
    const st=()=>h.js(`(p=>'marqueurs '+(p.counters.Menace||0)+', menace '+hasKw(compute(S).X.objs[p.uid],'Menace'))(S.perms[0])+' | main '+Z('p2','hand').map(e=>e.card.name).sort().join(',')+' | exil '+Z('p2','exile').map(e=>e.card.name).join(',')`);
    h.log(yes?'retrait accepté':'retrait refusé',':',st());
    h.js(`const q=S.perms[0];q.sick=false;S.phase='attack';render();atkSel={[q.uid]:'p2'};declareAttackers(true);S.pending=[];S.phase='block';blkSel={};render();declareBlockers(true);S.pending=[];S.phase='damage';dealDamage(true);pushPending();0`);
    h.log('  pile',h.js(`S.stack.length`));
    h.js(`if(S.stack.length)resolveTop();0`);answerAll(yes);
    h.js(`pushPending();0`);h.log('  réflexive sur la pile',h.js(`S.stack.length`));
    h.js(`if(S.stack.length)resolveTop();0`);answerAll(true);
    h.log('  après :',st());
  };
  await run(true);await run(false);
};
