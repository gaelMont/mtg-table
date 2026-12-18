// Rivals' Duel : deux créatures ciblées sans type de créature en commun (115.3), puis combat (701.14a). Changelin inclus.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  const bear2=await h.add('Runeclaw Bear','battlefield','p2');
  const giant=await h.add('Hill Giant','battlefield','p2');
  const chg=await h.add('Amoeboid Changeling','battlefield','p2');
  const tc=(a,b)=>h.js(`tcWhy({unique:1,shareNoCT:1},['${b}'],['${a}'],['${a}'],compute(S).X)||'cible valide'`);
  h.log('ours + ours',tc(bear,bear2));
  h.log('ours + géant',tc(bear,giant));
  h.log('ours + changelin',tc(bear,chg));
  h.log('même cible',tc(bear,bear));
  h.log('sans première cible',h.js(`tcWhy({unique:1,shareNoCT:1},['${giant}'],[],[],compute(S).X)`));
  await h.add("Rivals' Duel",'hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==="Rivals' Duel");const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['${bear}'],targets2:['${giant}']}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();applySBA();0`);
  h.log('après combat :',h.js(`S.perms.map(p=>p.card.name+' '+(p.damage||0)).sort().join(', ')`));
  h.log('cimetière p1',h.js(`Z('p1','graveyard').map(e=>e.card.name).sort().join(', ')`));
};
