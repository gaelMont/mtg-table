// Sigarda : les sorts et capacités d'un adversaire ne peuvent pas te faire sacrifier de permanents (101.2) ; tes propres effets le peuvent.
module.exports=async(W,h)=>{
  const cast=(name,pid,tg)=>h.js(`const e=Z('${pid}','hand').find(x=>x.card.name===${JSON.stringify(name)});const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'${pid}',src:{...e,controller:'${pid}'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:${JSON.stringify(tg)},targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'${pid}',card:e.card,stackUid:uid});pushPending();resolveTop();while(pick){answer(pick.qs&&pick.qs[pick.i]&&pick.qs[pick.i].opts?[pick.qs[pick.i].opts[0][0]]:'yes');}0`);
  const st=()=>h.js(`S.perms.map(q=>q.controller+':'+q.card.name).sort().join(', ')`);
  h.js(`S.perms=[];S.stack=[];S.active='p2';S.phase='main1';0`);
  await h.add('Sigarda, Host of Herons','battlefield','p1');
  await h.add('Grizzly Bears','battlefield','p1');
  await h.add('Diabolic Edict','hand','p2');await h.add('Diabolic Edict','hand','p1');
  h.log('A edict adverse');cast('Diabolic Edict','p2',['P:p1']);h.log(' ',await st());
  h.js(`S.active='p1';0`);
  h.log('B edict de Sigarda elle-même (contrôleur)');cast('Diabolic Edict','p1',['P:p1']);h.log(' ',await st());
};
