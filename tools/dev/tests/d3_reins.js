// Reins of Power : dégage les créatures des deux joueurs, échange leur contrôle jusqu'à la fin du tour, célérité (611.2c)
module.exports=async(W,h)=>{
  const a=await h.add('Grizzly Bears','battlefield','p1');
  const b=await h.add('Hill Giant','battlefield','p2');
  const c=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`for(const p of S.perms)p.tapped=true;0`);
  await h.add('Reins of Power','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Reins of Power');takeCard(e.id);S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,owner:'p1',fromZone:'hand',fromHand:true,units:[{...unitOf(e.card.spell,''),targets:['P:p2'],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
  const st=()=>h.js(`(()=>{const X=compute(S).X;return [${JSON.stringify(a)},${JSON.stringify(b)},${JSON.stringify(c)}].map(u=>{const o=X.objs[u];return o.name+' '+o.controller+(S.perms.find(p=>p.uid===u).tapped?' T':' D')+(o.abilities.some(x=>/haste/i.test(x.name||''))?' H':'')}).join(' | ')})()`);
  h.log('après résolution',await st());
};
