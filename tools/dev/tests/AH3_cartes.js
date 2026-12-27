// Lot AH3 : Hellkite Courser, Heartwood Storyteller, Happily Ever After, Hans Eriksson.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.emblems=[];S.combat=null;S.active='p1';S.phase='main1';S.players.forEach(p=>{p.lost=false;p.life=40;['hand','graveyard','library','command','exile'].forEach(z=>Z(p.id,z).length=0);});pick=null;0`);
  // répond aux questions avec la réponse donnée (ou la première option), puis résout la pile
  const run=(ans,stop)=>h.js(`(()=>{const A=${JSON.stringify(ans||null)};const q_=()=>{let n=0;while(pick&&n++<9){const q=pick.qs[pick.i];const o=q.opts||q.a;answer(q.pickN?(A==='no'&&!q.pickMin?[]:[A&&o.some(x=>x[0]===A)?A:o[0][0]]):(A||o[0][0]));}};let g=0;q_();pushPending();q_();while(S.stack.length&&g++<${stop||6}){resolveTop();q_();pushPending();q_();}render();return 0})()`);
  const zone=(z,p='p1')=>h.js(`Z('${p}','${z}').map(e=>e.card.name).join(',')`);
  const perms=()=>h.js(`S.perms.map(p=>p.card.name+(p.tapped?' (engagé)':'')).join(',')`);
  const etb=async n=>{const u=await h.add(n);h.js(`R.X=compute(S).X;emit({type:'etb',uid:'${u}'},R.X);0`);return u;};
  const step=s=>h.js(`R.X=compute(S).X;emit({type:'step',step:'${s}',player:'p1'},R.X);0`);

  for(const leave of [false,true]){
    reset();const c=await h.add('Grizzly Bears','command');h.js(`Z('p1','command')[0].card.isCommander=true;0`);
    await etb('Hellkite Courser');run();
    h.log('courser',perms(),'hâte',h.js(`Object.values(compute(S).X.objs).some(o=>o.name==='Grizzly Bears'&&/haste/i.test(JSON.stringify([o.kws,o.abilities])))`));
    if(leave)h.js(`R.X=compute(S).X;removePerm(S.perms.find(p=>p.card.name==='Grizzly Bears').uid,'gy',R.X);0`),run();
    h.js(`S.phase='end';R.X=compute(S).X;fireDelayed('end');0`);run();
    h.log('fin : bataille',perms(),'| commandement',zone('command'),'| cimetière',zone('graveyard'));
  }
  for(const a of ['yes','no']){
    reset();await h.add('Heartwood Storyteller');await h.add('Swamp','library','p2');await h.add('Swamp','library','p1');
    await h.jsa(`const c=clone(await dbCard('Divination'));R.X=compute(S).X;emit({type:'cast',player:'p1',card:c},R.X);return 0`);run(a);
    h.log('conteur',a,'p1',zone('hand'),'| p2',zone('hand','p2'));
  }
  for(const [nom,life,gy] of [['gagne',40,1],['PV insuffisants',39,1],['cinq types seulement',40,0]]){
    reset();await h.add('Happily Ever After');
    for(const n of ['Progenitus','Sol Ring','Forest'])await h.add(n);
    await h.add('Divination','graveyard');if(gy)await h.add('Lightning Bolt','graveyard');
    h.js(`P_('p1').life=${life};S.phase='upkeep';0`);step('upkeep');run();
    h.log('happily',nom,'adversaire éliminé',h.js(`!!P_('p2').lost`));
  }
  for(const [top,move] of [['Grizzly Bears'],['Divination'],['Colossal Dreadmaw'],['Grizzly Bears','part']]){
    reset();const u=await h.add('Hans Eriksson');await h.add(top,'library');
    h.js(`for(const p of S.perms)p.sick=false;S.phase='attack';atkSel={'${u}':'p2'};declareAttackers(true);0`);
    if(move){run(null,1);h.js(`R.X=compute(S).X;removePerm('${u}','gy',R.X);0`);}
    run();
    h.log('hans',top,move||'','| bataille',perms(),'| main',zone('hand'),'| cimetière',zone('graveyard'),'| attaquants',h.js(`Object.values(S.combat?.attackers||{}).join()`),'| blessures',h.js(`S.perms.map(p=>p.damage||0).join()`));
  }
};
