// Chandra, Fire Artisan : retrait de marqueurs de loyauté (coût et blessures simultanées, un seul déclenchement par lot)
module.exports=async(W,h)=>{
  const run=()=>{h.js(`for(const t of S.pending)t.sel=['P:p2'];0`);for(let i=0;i<10;i++){h.js(`let g=0;while((S.pending.length||S.stack.length)&&!pick&&g++<8){if(S.pending.length)pushPending();else resolveTop();}0`);
    if(!h.js(`!!pick`))break;h.js(`const q=pick.qs[pick.i];const o=(q.opts||q.a||[]).map(x=>x[0]);answer([o.includes('P:p2')?'P:p2':o[0]])`);}};
  h.js(`S.perms.length=0;0`);
  const c=await h.add('Chandra, Fire Artisan','battlefield','p1');
  const st=()=>h.js(`(S.perms.find(p=>p.uid==='${c}')?.counters.loyalty??'partie')+' | PV p2 '+P_('p2').life`);
  h.log('départ',st());
  const a=await h.add('Grizzly Bears','battlefield','p2'),b=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`dmgBatch={};const X=compute(S).X;dealDmg(X.objs['${a}'],'${c}',1,true,X);dealDmg(X.objs['${b}'],'${c}',1,true,X);flushBatch(X);0`);
  h.log('déclenchements',h.js(`S.pending.length`));run();h.log('deux attaquants',st());
  h.js(`const X=compute(S).X;dealDmg(X.objs['${a}'],'${c}',5,false,X);0`);run();h.log('blessures au-delà de la loyauté',st());
  const d=await h.add('Chandra, Fire Artisan','battlefield','p1');
  h.js(`const p=S.perms.find(x=>x.uid==='${d}');p.counters.loyalty=9;R.X=compute(S).X;const act=p.card.activations[1];const x=compute(S).X;const b=p.counters.loyalty;p.counters.loyalty-=7;ctrLost(p,'loyalty',7,x);0`);run();h.log('coût -7','PV p2 '+h.js(`P_('p2').life`));
};
