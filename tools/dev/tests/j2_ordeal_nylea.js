// Ordeal of Nylea : marqueur à chaque attaque, sacrifice au 3e, puis 2 terrains de base (603.4).
module.exports=async(W,h)=>{
  const drain=()=>{for(let i=0;i<8&&h.js(`S.stack.length`);i++){h.js(`resolveTop();pushPending();0`);
    while(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.log(' choix',q.key.slice(0,3));h.js(`answer(pick.qs[pick.i].opts?pick.qs[pick.i].opts.slice(0,2).map(x=>x[0]):'yes')`);}}};
  h.js(`S.perms=[];0`);
  const b=await h.add('Grizzly Bears','battlefield','p1');
  const o=await h.jsa(`const c=await dbCard('Ordeal of Nylea');const p=addPerm(clone(c),'p1');p.attachedTo='${b}';return p.uid`);
  await h.add('Forest','library','p1');await h.add('Forest','library','p1');await h.add('Forest','library','p1');
  const st=()=>h.js(`(S.perms.find(q=>q.uid==='${b}').counters['+1/+1']||0)+' aura:'+!!S.perms.find(q=>q.uid==='${o}')+' terrains:'+S.perms.filter(q=>q.card.types.includes('Land')).length`);
  for(let i=1;i<=3;i++){h.js(`emit({type:'attacks',uid:'${b}',player:'p1'});pushPending();0`);drain();h.log('attaque',i,await st());}
  h.log(" pile",h.js(`S.stack.length`),"pick",h.js(`!!pick`),"lib",h.js(`Z("p1","library").length`));
};
