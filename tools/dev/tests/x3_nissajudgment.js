// Nissa's Judgment : soutien 2, puis chaque créature avec un marqueur +1/+1 inflige des blessures égales à sa force (701.41, 120.3)
module.exports=async(W,h)=>{
  const names=pid=>h.js(`S.perms.filter(p=>p.controller==='${pid}'&&compute(S).X.objs[p.uid].types.includes('Creature')).map(p=>p.card.name+' '+compute(S).X.objs[p.uid].p+'/'+compute(S).X.objs[p.uid].t+(p.damage?' ('+p.damage+' dégâts)':'')).sort().join(', ')||'rien'`);
  const cast=(tg,tg2)=>h.js(`const e=Z('p1','hand').find(x=>x.card.name==="Nissa's Judgment");const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:${JSON.stringify(tg)},targets2:${JSON.stringify(tg2)}}],params:{},forced:false,thisAb:null});resolveTop();applySBA();0`);
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];for(const p of ['p1','p2'])for(const q of ['hand','graveyard'])Z(p,q).splice(0,Z(p,q).length);S.active='p1';0`);
  await reset();
  await h.add("Nissa's Judgment",'hand','p1');
  const A=await h.add('Grizzly Bears','battlefield','p1');const B=await h.add('Hill Giant','battlefield','p1');
  const C=await h.add('Runeclaw Bear','battlefield','p1');await h.js(`S.perms.find(p=>p.uid==='${C}').counters={'+1/+1':1};0`);
  await h.add('Llanowar Elves','battlefield','p1');
  const W_=await h.add('Craw Wurm','battlefield','p2');
  h.log('avant p1',await names('p1'));
  await cast([A,B],[W_]);
  h.log('après p1',await names('p1'));
  h.log('p2',await names('p2'));
  h.log('cimetière p2',await h.js(`Z('p2','graveyard').map(e=>e.card.name).join(',')`));
  // sans cible de soutien : seule la créature qui avait déjà un marqueur inflige des blessures
  await reset();
  await h.add("Nissa's Judgment",'hand','p1');
  const C2=await h.add('Runeclaw Bear','battlefield','p1');await h.js(`S.perms.find(p=>p.uid==='${C2}').counters={'+1/+1':1};0`);
  await h.add('Llanowar Elves','battlefield','p1');
  const W2=await h.add('Craw Wurm','battlefield','p2');
  await cast([],[W2]);
  h.log('2 : p2',await names('p2'));
  // sans cible adverse : les marqueurs sont quand même posés
  await reset();
  await h.add("Nissa's Judgment",'hand','p1');
  const A3=await h.add('Grizzly Bears','battlefield','p1');
  await cast([A3],[]);
  h.log('3 : p1',await names('p1'));
};
