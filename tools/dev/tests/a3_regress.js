// Contrôle de non-régression des mécanismes touchés : réplique native, jeton copie, contrôle donné, combat
module.exports=async(W,h)=>{
  const cast=(name,tg,tg2=[],pid='p1')=>h.js(`const e=Z('${pid}','hand').find(x=>x.card.name===${JSON.stringify(name)});const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'${pid}',src:{...e,controller:'${pid}'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:${JSON.stringify(tg)},targets2:${JSON.stringify(tg2)}}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'${pid}',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
  // réplique native
  const id=await h.add('Gigadrowse','hand','p1');
  h.js(`openCheck(Z('p1','hand').find(x=>x.card.name==='Gigadrowse').card,'p1','cast',null,null,'${id}');pick.repN={0:2};0`);
  h.log('réplique native : coûts',h.js(`repCostsOf(pick).length`),'coût',h.js(`costOf(pick)`));
  h.js(`doStack();0`);h.log('  pile',h.js(`S.stack.length`),'copies',h.js(`S.stack.filter(t=>t.copy).length`));h.js(`S.stack=[];pick=null;0`);
  // jeton copie d'une créature
  const b=await h.add('Grizzly Bears','battlefield','p1');await h.add('Cackling Counterpart','hand','p1');
  cast('Cackling Counterpart',[b]);
  h.log('jeton copie',h.js(`S.perms.filter(p=>p.card.name==='Grizzly Bears'&&p.card.token).length`));
  // contrôle donné définitivement
  const g=await h.add('Sol Ring','battlefield','p1');await h.add('Donate','hand','p1');
  cast('Donate',['P:p2'],[g]);
  h.log('Donate : contrôleur',h.js(`compute(S).X.objs['${g}'].controller`));
  // combat
  const c1=await h.add('Craw Wurm','battlefield','p2');await h.add('Prey Upon','hand','p1');
  cast('Prey Upon',[b],[c1]);
  h.log('Prey Upon : dégâts',h.js(`S.perms.find(p=>p.uid==='${b}').damage`),h.js(`S.perms.find(p=>p.uid==='${c1}').damage`));
};
