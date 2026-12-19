module.exports=async(W,h)=>{
  const drain=()=>{for(let i=0;i<8&&h.js(`S.stack.length`);i++){h.js(`resolveTop();pushPending();0`);
    while(h.js(`!!pick`)){h.js(`answer(pick.qs[pick.i].opts?pick.qs[pick.i].opts.slice(0,2).map(x=>x[0]):'yes')`);}}};
  h.js(`S.perms=[];0`);
  for(const way of ['prowl',null]){
    for(let i=0;i<3;i++)await h.add('Forest','library','p1');
    const before=h.js(`Z("p1","hand").length`);
    await h.jsa(`const c=await dbCard('Latchkey Faerie');const p=addPerm(clone(c),'p1',{way:${JSON.stringify(way)},castBy:'p1'});emit({type:'etb',uid:p.uid,player:'p1'});pushPending();return 1`);
    drain();
    h.log('façon',way||'normale','cartes piochées',h.js(`Z("p1","hand").length`)-before);
  }
};
