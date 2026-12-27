// Clown Car : X d6 ; impair = jeton Clown Robot 1/1, pair = marqueur +1/+1 (706.2).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const run=async(label,x,rolls)=>{h.js(`S.perms=[];S.stack=[];S.pending=[];0`);const car=await h.add('Clown Car','battlefield','p1');
    h.js(`(()=>{const p=S.perms.find(p=>p.uid==='${car}');p.params={...(p.params||{}),X:${x}};const R_=${JSON.stringify(rolls)};let i=0;const o=Math.random;Math.random=()=>(R_[i++]-1)/6+0.01;try{emit({type:'etb',uid:'${car}'},compute(S).X);pushPending();resolveTop();}finally{Math.random=o;}render();})()`);
    h.log(label,h.js(`(()=>{const p=S.perms.find(p=>p.uid==='${car}');return 'jetons='+S.perms.filter(q=>q.card.name==='Clown Robot').length+' marqueurs='+(p.counters['+1/+1']||0)+' pile='+S.stack.length+' attente='+S.pending.length})()`));};
  await run('X=4 (1,2,3,6)',4,[1,2,3,6]);
  await run('X=3 (5,5,5)',3,[5,5,5]);
  await run('X=2 (4,2)',2,[4,2]);
  await run('X=0',0,[]);
};
