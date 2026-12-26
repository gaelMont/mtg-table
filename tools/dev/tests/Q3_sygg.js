// Sygg, River Cutthroat : à chaque étape de fin, pioche si un adversaire a perdu 3 PV ou plus ce tour-ci
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main2';Z('p1','hand').length=0;0`);
  for(let i=0;i<4;i++)await h.add('Forest','library','p1');
  await h.add('Sygg, River Cutthroat');
  for(const [lost,act] of [[2,'p1'],[3,'p1'],[4,'p2']]){
    h.js(`S.stack=[];S.pending=[];Z('p1','hand').length=0;S.active='${act}';S.ts.lifeLost={p2:${lost}};emit({type:'step',step:'end',player:'${act}'});0`);
    h.log('perdu',lost,'tour de',act,': déclenchées',h.js(`S.pending.length`));
    h.js(`let g=0;while((S.pending.length||S.stack.length&&!pick)&&g++<6){if(S.pending.length)pushPending();else resolveTop();}if(pick)answer('yes');0`);
    h.log('  main p1',h.js(`Z('p1','hand').length`),'| attente',h.js(`(S.stack.length+S.pending.length)`));
  }
};
