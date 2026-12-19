module.exports=async(W,h)=>{
  const drain=()=>{for(let i=0;i<8&&h.js(`S.stack.length`);i++){h.js(`resolveTop();pushPending();0`);
    while(h.js(`!!pick`)){h.js(`answer(pick.qs[pick.i].opts?pick.qs[pick.i].opts.slice(0,2).map(x=>x[0]):'yes')`);}}};
  h.js(`S.perms=[];0`);
  for(const nm of ['Ordeal of Thassa','Ordeal of Heliod']){
    const b=await h.add('Grizzly Bears','battlefield','p1');
    const o=await h.jsa(`const c=await dbCard('${nm}');const p=addPerm(clone(c),'p1');p.attachedTo='${b}';return p.uid`);
    for(let i=0;i<5;i++)await h.add('Forest','library','p1');
    const st=()=>h.js(`(S.perms.find(q=>q.uid==='${b}').counters['+1/+1']||0)+' aura:'+!!S.perms.find(q=>q.uid==='${o}')+' main:'+Z("p1","hand").length+' pv:'+P_("p1").life`);
    for(let i=1;i<=3;i++){h.js(`emit({type:'attacks',uid:'${b}',player:'p1'});pushPending();0`);drain();h.log(nm,'attaque',i,await st());}
  }
};
