// Staff of the Storyteller : un seul marqueur par création de jetons créatures (111.1, 603.2).
module.exports=async(W,h)=>{
  const cast=(name,tg)=>h.js(`const e=Z('p1','hand').find(x=>x.card.name==='${name}');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:${JSON.stringify(tg)},targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
  const cnt=()=>h.js(`(S.perms.find(q=>q.card.name==='Staff of the Storyteller').counters.story||0)`);
  const drain=()=>{for(let i=0;i<8&&(h.js(`S.stack.length`)||h.js(`S.pending.length`));i++){h.js(`pushPending();resolveTop();0`);}};
  h.js(`S.perms=[];0`);
  await h.add('Staff of the Storyteller','battlefield','p1');
  drain();
  h.log('avant, marqueurs',cnt());
  await h.add('Raise the Alarm','hand','p1');
  cast('Raise the Alarm',[]);drain();
  h.log('Raise the Alarm (2 jetons), marqueurs',cnt());
  h.log('jetons',h.js(`S.perms.filter(q=>q.card.token).length`));
};
