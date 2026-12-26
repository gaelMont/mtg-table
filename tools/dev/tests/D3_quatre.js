// Crashing Boars, Crystalline Giant, Consuming Tide, Dance of the Dead
module.exports=async(W,h)=>{
  const run=(pickIdx)=>{h.js(`let g=0;while((S.pending.length||S.stack.length)&&!pick&&g++<8){if(S.pending.length)pushPending();else resolveTop();}0`);
    for(let i=0;i<8&&h.js(`!!pick`);i++){const k=h.js(`pick.qs[pick.i].key`);
      h.log('question',h.js(`pick.qs[pick.i].q`));
      h.js(k.startsWith('pd:')?`answer('yes')`:`answer([pick.qs[pick.i].opts[${pickIdx||0}][0]])`);
      h.js(`let g2=0;while((S.pending.length||S.stack.length)&&!pick&&g2++<8){if(S.pending.length)pushPending();else resolveTop();}0`);}};
  // Sangliers : le défenseur choisit une créature dégagée
  const b=await h.add('Crashing Boars','battlefield','p1');
  await h.add('Grizzly Bears','battlefield','p2');await h.add('Hill Giant','battlefield','p2');
  h.js(`S.active='p1';S.phase='attack';ensureCombat();S.combat.attackers['${b}']='p2';emit({type:'attacks',uid:'${b}',defender:'p2'},compute(S).X);0`);
  run(1);
  h.log('blocage exigé',h.js(`(S.blockReqs||[]).map(q=>compute(S).X.objs[q.blocker].name+' > '+compute(S).X.objs[q.attacker].name).join()`));
  h.log('illégal sans bloqueur',h.js(`blockIssues(compute(S).X).join(' / ')`));
  h.js(`S.combat=null;S.blockReqs=[];0`);
  // Géant cristallin : marqueur au hasard parmi ceux qu'il n'a pas
  const g=await h.add('Crystalline Giant','battlefield','p1');
  h.js(`window.__r=Math.random;Math.random=()=>0;0`);
  const ctr=()=>h.js(`JSON.stringify(S.perms.find(p=>p.uid==='${g}').counters)`);
  for(let i=0;i<2;i++){h.js(`emit({type:'step',step:'bcombat',player:'p1'},compute(S).X);0`);run();h.log('géant',ctr());}
  h.js(`const p=S.perms.find(p=>p.uid==='${g}');for(const k of ['Flying','First strike','Deathtouch','Hexproof','Lifelink','Menace','Reach','Trample','Vigilance','+1/+1'])p.counters[k]=1;emit({type:'step',step:'bcombat',player:'p1'},compute(S).X);0`);
  run();h.log('géant complet',ctr());
  h.js(`Math.random=window.__r;0`);
};
