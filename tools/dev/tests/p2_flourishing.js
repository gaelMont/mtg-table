// Unbound Flourishing : double X d'un sort de permanent avec {X} (107.3), copie un éphémère / une capacité dont le coût contient {X}
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  await h.add('Unbound Flourishing','battlefield','p1');
  const push=(n,x,xc)=>h.js(`const c=clone(Z('p1','hand').find(e=>e.card.name==='${n}').card);const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',src:{controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(c.spell||{},''),targets:['P:p2'],targets2:[]}],params:{X:${x}},forced:false,thisAb:null});emit({type:'cast',xCost:${xc},player:'p1',card:c,stackUid:uid});pushPending();0`);
  const run=()=>h.js(`let g=0;while(S.pending.length&&g++<5)pushPending();while(S.stack.length&&/Unbound|déclench/.test(S.stack[S.stack.length-1].name)&&g++<10)resolveTop({});0`);
  const st=()=>h.js(`S.stack.map(x=>x.name+' X='+(x.params?.X??'-')).join(' | ')`);
  await h.add('Walking Ballista','hand','p1');await h.add('Fireball','hand','p1');await h.add('Grizzly Bears','hand','p1');
  push('Walking Ballista',2,true);run();h.log('permanent avec X :',await st());
  h.js(`S.stack=[];0`);
  push('Grizzly Bears',0,false);run();h.log('permanent sans X :',await st());
  h.js(`S.stack=[];0`);
  push('Fireball',3,true);run();h.log('éphémère avec X :',await st());
  h.js(`S.stack=[];0`);
  push('Fireball',3,false);run();h.log('même sort, sans X dans le coût :',await st());
  h.js(`S.stack=[];0`);
  const act=xc=>h.js(`S.stack=[];const uid='s'+(S.nextId++);S.stack.push({uid,kind:'ability',name:'Capacité test',text:'x',card:null,controller:'p1',src:{controller:'p1'},srcUid:null,perm:null,units:[{targets:[],targets2:[],actions:[]}],params:{X:2},forced:false,thisAb:null});emit({type:'activated',xCost:${xc},player:'p1',stackUid:uid});pushPending();0`);
  act(true);run();h.log('capacité avec {X} :',await st());
  act(false);run();h.log('capacité sans {X} :',await st());
};
