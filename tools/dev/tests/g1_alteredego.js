// Altered Ego : arrive comme une copie d'une créature, avec X marqueurs +1/+1 supplémentaires (707.2, 707.9d).
module.exports=async(W,h)=>{
  const info=()=>h.js(`S.perms.filter(p=>p.controller==='p1').map(p=>{const o=compute(S).X.objs[p.uid];return o.name+' '+o.p+'/'+o.t+' marqueurs '+(p.counters['+1/+1']||0)}).join(' | ')||'rien'`);
  const run=async(x,copy)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';0`);
    const b=await h.add('Grizzly Bears','battlefield','p2');
    const c=await h.jsa(`const c=clone(await dbCard('Altered Ego'));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:1,units:[],params:{X:${x}},forced:false});resolveTop();return 1`);
    for(let i=0;i<4&&h.js(`!!pick`);i++)h.js(`answer(${copy?`['${b}']`:'[]'})`);
    h.js(`for(let i=0;i<5;i++){if(S.pending.length)pushPending();if(S.stack.length)resolveTop();applySBA();}0`);
    h.log(` X=${x} ${copy?'copie':'sans copie'} :`,await info());
  };
  await run(3,true);
  await run(0,true);
  await run(2,false);
};
