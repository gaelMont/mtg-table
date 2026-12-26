// Primal Empathy : pioche si tu contrôles une créature de la plus grande force (ex æquo compris), sinon marqueur +1/+1 au choix.
module.exports=async(W,h)=>{
  const run=async(label,mine,theirs)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='upkeep';Z('p1','hand').length=0;Z('p1','library').length=0;render();0`);
    for(let i=0;i<3;i++)await h.add('Plains','library','p1');
    await h.add('Primal Empathy','battlefield','p1');
    for(const n of mine)await h.add(n,'battlefield','p1');for(const n of theirs)await h.add(n,'battlefield','p2');
    h.js(`S.pending=[];emit({type:'step',step:'upkeep',player:'p1'},compute(S).X);pushPending();render();if(S.stack.length)resolveTop();0`);
    let q=0;for(let i=0;i<5&&h.js(`!!pick`);i++){const o=h.js(`pick.qs[pick.i].opts`);q=o.length;h.js(`answer(${JSON.stringify([o[o.length-1][0]])})`);}
    h.js(`render()`);
    h.log(label,'main',h.js(`Z('p1','hand').length`),'choix',q,'|',h.js(`S.perms.filter(p=>R.X.objs[p.uid].types.includes('Creature')).map(p=>p.controller+':'+p.card.name+' '+R.X.objs[p.uid].p).join(', ')`));
  };
  await run('ex æquo :',['Hill Giant'],['Hill Giant']);
  await run('plus petite :',['Grizzly Bears','Llanowar Elves'],['Craw Wurm']);
  await run('sans créature :',[],['Craw Wurm']);
  await run('aucune créature :',[],[]);
};
