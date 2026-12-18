// Ezuri's Predation : un jeton 4/4 par créature adverse, tous les combats ont lieu en même temps (701.14a)
module.exports=async(W,h)=>{
  const names=pid=>h.js(`S.perms.filter(p=>p.controller==='${pid}'&&compute(S).X.objs[p.uid].types.includes('Creature')).map(p=>p.card.name+' '+compute(S).X.objs[p.uid].p+'/'+compute(S).X.objs[p.uid].t+(p.damage?' ('+p.damage+' dégâts)':'')).sort().join(', ')||'rien'`);
  const cast=(name,tg)=>h.js(`const e=Z('p1','hand').find(x=>x.card.name===${JSON.stringify(name)});const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:${JSON.stringify(tg)},targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
  h.js(`S.perms=S.perms.filter(p=>p.controller==='p1'&&!compute(S).X.objs[p.uid].types.includes('Creature'));S.players.push({id:'p3',name:'J3',life:40,zones:{hand:[],library:freshLib(),graveyard:[],exile:[]}});0`);
  await h.add("Ezuri's Predation",'hand','p1');
  await h.add('Grizzly Bears','battlefield','p2');
  await h.add('Craw Wurm','battlefield','p2');
  await h.add('Hill Giant','battlefield','p3');
  await h.add('Sol Ring','battlefield','p3');
  await h.add('Llanowar Elves','battlefield','p1');
  const snap=t=>{h.log(t);for(const q of ['p1','p2','p3'])h.log('  '+q+' :',names(q));};
  snap('avant');
  cast("Ezuri's Predation",[]);
  snap('après (avant les actions d\'état)');
  h.js(`applySBA();0`);
  snap('après les actions d\'état (704.5g)');
  h.log('cimetières p2',h.js(`Z('p2','graveyard').map(e=>e.card.name).sort().join(', ')`),'| p3',h.js(`Z('p3','graveyard').map(e=>e.card.name).sort().join(', ')`));
  h.log('pile',h.js(`S.stack.length`));
};
