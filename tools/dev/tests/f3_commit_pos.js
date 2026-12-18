// Commit : met un sort ou un permanent non-terrain deuxième depuis le dessus de la bibliothèque de son propriétaire (401.4)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});0`);
  for(let i=0;i<4;i++){await h.add('Island','library','p1');await h.add('Swamp','library','p2');}
  const cast=(name,pid,tg)=>h.js(`const e=Z('${pid}','hand').find(x=>x.card.name==='${name}');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'${pid}',src:{...e,controller:'${pid}'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:${JSON.stringify(tg)},targets2:[]}],params:{},forced:false,thisAb:null});Z('${pid}','hand').splice(Z('${pid}','hand').indexOf(e),1);emit({type:'cast',player:'${pid}',card:e.card,stackUid:uid});pushPending();uid`);
  const drain=()=>{let g=0;while(h.js(`S.stack.length`)&&g++<6){h.js(`resolveTop();0`);h.js(`pushPending();0`);}};
  const lib=(p)=>h.js(`Z('${p}','library').slice(0,3).map(e=>e.card.name).join(',')`);
  // 1 : sur un sort adverse
  await h.add('Lightning Bolt','hand','p2');await h.add('Commit','hand','p1');
  const b=cast('Lightning Bolt','p2',['P:p1']);
  cast('Commit','p1',['S:'+b]);drain();
  h.log('sort : bibliothèque p2',lib('p2'),'; cimetière p2',h.js(`Z('p2','graveyard').length`),'; vie p1',h.js(`P_('p1').life`));
  // 2 : sur un permanent
  const bear=await h.add('Grizzly Bears','battlefield','p2');
  await h.add('Commit','hand','p1');
  cast('Commit','p1',[bear]);drain();
  h.log('permanent : bibliothèque p2',lib('p2'),'; champ p2',h.js(`S.perms.filter(p=>p.controller==='p2').length`));
};
