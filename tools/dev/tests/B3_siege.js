// Frontier Siege : Khans (mana à chaque phase principale), Dragons (la créature volante arrivée se bat, 701.14)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.delayed=[];S.active='p1';S.phase='main1';S.turn=3;0`);
  const u=await h.add('Frontier Siege','battlefield','p1');
  const run=()=>h.js(`let g=0;while((S.pending.length||S.stack.length)&&g++<10){if(S.pending.length){pushPending();continue;}const t=S.stack[S.stack.length-1];if(t.units?.[0]&&S.tgt){t.units[0].targets=[S.tgt];t.targets=[S.tgt];}resolveTop();if(pick&&pick.mode==='choice'){const A={};for(const q of pick.qs)A[q.key]=['yes'];pick=null;resolveTop(A);}}0`);
  const mode=m=>h.js(`const p=S.perms.find(p=>p.uid==='${u}');p.params={...(p.params||{}),mode:'${m}',chosenMode:'${m}'};0`);
  const pool=()=>h.js(`S.log.slice(-6).map(x=>x.msg||x.text||x).filter(x=>/mana/i.test(x)).slice(-1)[0]||''`);
  mode('Khans');
  for(const s of ['main1','main2']){h.js(`S.players.forEach(p=>p.pool&&(p.pool={}));emit({type:'step',step:'${s}',player:'p1'},compute(S).X);0`);h.log(s,'déclenchements',h.js(`S.pending.length`));run();h.log(pool().replace(/<[^>]*>/g,''));}
  mode('Dragons');
  const foe=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`S.pending=[];S.stack=[];S.tgt='${foe}';0`);
  const d=await h.add('Serra Angel','battlefield','p1');
  h.js(`emit({type:'etb',uid:'${d}'},compute(S).X);0`);run();
  h.log('blessures sur l\'ours adverse',h.js(`!!S.perms.find(p=>p.uid==='${foe}')&&S.perms.find(p=>p.uid==='${foe}').damage`),'; blessures sur l\'Ange',h.js(`S.perms.find(p=>p.uid==='${d}')?.damage||0`));
};
