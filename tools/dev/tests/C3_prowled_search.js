module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];0`);
  const cast=(name,tg,pid='p1')=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(name)}));const u='s'+(S.nextId++);S.stack.push({uid:u,kind:'spell',name:c.name,text:'',card:c,controller:'${pid}',owner:'${pid}',src:{controller:'${pid}',colors:c.colors,types:c.types,sub:[],name:c.name,kws:[]},srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:${JSON.stringify(tg)},targets2:[]}],params:{},forced:false,thisAb:null});return u`);
  const asked=[];
  const run=(pickFn)=>{h.js(`resolveTop();0`);for(let i=0;i<6&&h.js(`!!(pick&&pick.mode==='choice')`);i++){const qs=JSON.parse(h.js(`JSON.stringify(pick.qs)`));const A={};for(const q of qs){const o=(q.opts||q.a||[]);A[q.key]=pickFn(q,o);asked.push(o.map(x=>x[1]).join('/'));}h.js(`const A0=${JSON.stringify(A)};pick=null;resolveTop(A0);0`);}};
  for(const way of ['prowl',null]){
    h.js(`S.perms=[];S.stack=[];S.pending=[];Z('p2','library').length=0;Z('p2','exile').length=0;0`);
    for(let i=0;i<5;i++)await h.add('Forest','library','p2');
    await h.jsa(`const c=await dbCard('Earwig Squad');const p=addPerm(clone(c),'p1',{way:${JSON.stringify(way)},castBy:'p1'});emit({type:'etb',uid:p.uid,player:'p1'});pushPending();return 1`);
    for(let i=0;i<6&&(h.js(`!!pick`)||h.js(`S.stack.length`));i++){
      if(h.js(`!!pick`))h.js(`answer(pick.qs[pick.i].opts?pick.qs[pick.i].opts.slice(0,pick.qs[pick.i].pickN||1).map(x=>x[0]):pick.qs[pick.i].a[0][0]);0`);
      else h.js(`resolveTop();0`);}
    h.log('façon',way||'normale','exilées',h.js(`Z('p2','exile').length`),'bibliothèque',h.js(`Z('p2','library').length`));
  }
};
