// Bontu's Last Reckoning : tous les terrains (même dégagés au moment de la résolution, ou arrivés après) restent engagés à la prochaine étape de dégagement, une seule fois (502.3).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const l1=await h.add('Swamp','battlefield','p1');
  const c1=await h.add('Grizzly Bears','battlefield','p2');
  const o=await h.add('Swamp','battlefield','p2');
  await h.add("Bontu's Last Reckoning",'hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==="Bontu's Last Reckoning");S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[]}],params:{}});resolveTop();0`);
  const l2=await h.add('Swamp','battlefield','p1');
  const step=p=>h.js(`S.perms.forEach(q=>q.tapped=true);S.active='${p}';S.stack=[];enterStep('untap');0`);
  const t=()=>h.js(`[${JSON.stringify([l1,l2,o])}].flat().map(u=>S.perms.find(q=>q.uid===u).tapped?1:0).join('')`);
  h.log('créatures',h.js(`S.perms.filter(q=>q.card.types.includes('Creature')).length`));
  step('p2');await h.sleep(50);h.log('après dégagement p2',t());
  step('p1');await h.sleep(50);h.log('1er dégagement p1',t());
  step('p1');await h.sleep(50);h.log('2e dégagement p1',t());
};
