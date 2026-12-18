// Saw in Half : si la créature meurt ainsi, son contrôleur crée deux jetons copies avec moitié de la force/endurance (arrondi au-dessus), d'après la dernière information connue.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.active='p1';S.phase='main1';0`);
  const cast=(tg)=>h.js(`render();const e=Z('p1','hand').find(x=>x.card.name==="Saw in Half");const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1',colors:e.card.colors||[],types:e.card.types||[],kws:[]},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:${JSON.stringify([tg])},targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();let g=0;while(S.stack.length&&g++<9)resolveTop();0`);
  const st=p=>h.js(`S.perms.filter(q=>q.controller==='${p}').map(q=>{const o=compute(S).X.objs[q.uid];return q.card.name+(q.card.token?' (jeton)':'')+' '+o.p+'/'+o.t}).sort().join(' | ')`);
  const big=await h.add('Hill Giant','battlefield','p2');
  h.js(`S.perms.find(q=>q.uid==='${big}').counters['+1/+1']=1;0`);
  await h.add('Saw in Half','hand','p1');
  cast(big);
  h.log('4/4 détruit : p2 a',st('p2'));
  const ind=await h.add('Darksteel Colossus','battlefield','p2');
  await h.add('Saw in Half','hand','p1');
  cast(ind);
  h.log('indestructible : p2 a',st('p2'));
  const odd=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`S.perms.find(q=>q.uid==='${odd}').counters['+1/+1']=1;0`);
  await h.add('Saw in Half','hand','p1');
  cast(odd);
  h.log('3/3 détruit : p2 a',st('p2'));
};
