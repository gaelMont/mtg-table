// Baral, Chief of Compliance : quand un sort ou une capacité que tu contrôles contre un sort, tu peux piocher puis défausser (701.6a) ; pas pour un contre adverse ni un sort non contré.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});0`);
  await h.add('Baral, Chief of Compliance','battlefield','p1');
  for(let i=0;i<6;i++)await h.add('Island','library','p1');
  await h.add('Mountain','hand','p1');
  const cast=(name,pid,tg)=>h.js(`const e=Z('${pid}','hand').find(x=>x.card.name==='${name}');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'${pid}',src:{...e,controller:'${pid}'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:${JSON.stringify(tg)},targets2:[]}],params:{},forced:false,thisAb:null});Z('${pid}','hand').splice(Z('${pid}','hand').indexOf(e),1);emit({type:'cast',player:'${pid}',card:e.card,stackUid:uid});pushPending();uid`);
  const drain=()=>{let g=0;while((h.js(`S.stack.length`)||h.js(`!!pick`)||h.js(`S.pending.length`))&&g++<8){h.js(`pushPending();0`);if(!h.js(`S.stack.length`)&&!h.js(`!!pick`))break;if(!h.js(`!!pick`))h.js(`resolveTop();0`);let k=0;while(h.js(`!!pick`)&&k++<6){const q=h.js(`pick.qs[pick.i].key`);h.log('  question',h.js(`pick.qs[pick.i].q.slice(0,70)`));h.js(q==='may'||q.startsWith('pd:')?`answer('yes')`:`(()=>{const x=pick.qs[pick.i];answer(x.opts?[x.opts[0][0]]:x.a[0][0]);})()`);}}};
  const st=t=>h.log(t,'main p1',h.js(`Z('p1','hand').length`),'cimetière p1',h.js(`Z('p1','graveyard').map(e=>e.card.name).sort().join(',')`),'pile',h.js(`S.stack.length`));
  // 1 : p1 contre le sort de p2
  await h.add('Lightning Bolt','hand','p2');await h.add('Counterspell','hand','p1');
  const bolt=cast('Lightning Bolt','p2',['P:p1']);
  cast('Counterspell','p1',['S:'+bolt]);
  drain();st('1 contre par p1');
  // 2 : p2 contre le sort de p1 : Baral ne se déclenche pas
  await h.add('Lightning Bolt','hand','p1');await h.add('Counterspell','hand','p2');
  const b2=cast('Lightning Bolt','p1',['P:p2']);
  cast('Counterspell','p2',['S:'+b2]);
  drain();st('2 contre par p2');
  // 3 : sort incontrable
  await h.add('Abrupt Decay','hand','p2');await h.add('Counterspell','hand','p1');
  const ad=cast('Abrupt Decay','p2',[]);
  cast('Counterspell','p1',['S:'+ad]);
  drain();st('3 sort incontrable');
};
