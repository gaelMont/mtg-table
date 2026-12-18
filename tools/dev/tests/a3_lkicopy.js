// Fractured Identity : exile le permanent ciblé, puis chaque joueur autre que son contrôleur crée un jeton copie (707.2, 608.2h)
module.exports=async(W,h)=>{
  const names=pid=>h.js(`S.perms.filter(p=>p.controller==='${pid}').map(p=>p.card.name+(p.card.token?'(jeton)':'')).sort().join(', ')||'rien'`);
  const cast=(name,tg)=>h.js(`const e=Z('p1','hand').find(x=>x.card.name==='${name}');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:${JSON.stringify(tg)},targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
  const snap=t=>{h.log(t);for(const q of ['p1','p2','p3','p4'])h.log('  '+q+' :',names(q));};
  h.js(`for(const n of [3,4])S.players.push({id:'p'+n,name:'J'+n,life:40,zones:{hand:[],library:freshLib(),graveyard:[],exile:[]}});0`);
  for(let i=0;i<3;i++)await h.add('Fractured Identity','hand','p1');
  const b=await h.add('Grizzly Bears','battlefield','p2');
  const before=h.js(`S.perms.filter(p=>p.controller!=='p2').length`);
  cast('Fractured Identity',[b]);
  snap('Ours de p2 visé');
  h.log('ours exilé',h.js(`Z('p2','exile').some(e=>e.card.name==='Grizzly Bears')`),'permanents hors p2 :',before,'->',h.js(`S.perms.filter(p=>p.controller!=='p2').length`));
  // un jeton visé : il disparaît en exil, les copies sont créées d'après lui (707.2)
  const t=await h.jsa(`const c=await dbCard('Llanowar Elves');return addPerm({...clone(c),token:true},'p3').uid;`);
  cast('Fractured Identity',[t]);
  snap('Jeton elfe de p3 visé');
};
