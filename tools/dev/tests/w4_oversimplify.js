// Oversimplify : exile les créatures, puis chaque joueur reçoit un Fractal avec autant de marqueurs que la force totale de SES créatures exilées (608.2h).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  await h.add('Hill Giant','battlefield','p1');await h.add('Grizzly Bears','battlefield','p1');await h.add('Hill Giant','battlefield','p2');
  await h.add('Forest','battlefield','p1');
  await h.add('Oversimplify','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Oversimplify');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[]}],params:{},forced:false,thisAb:null});pushPending();resolveTop();0`);
  for(const p of ['p1','p2'])h.log(p,'jetons Fractal :',h.js(`S.perms.filter(q=>q.controller==='${p}'&&q.card.name==='Fractal').map(q=>(q.counters['+1/+1']||0)).join(',')`));
  h.log('créatures restantes (hors jetons) :',h.js(`S.perms.filter(q=>q.card.types.includes('Creature')&&!q.card.token).length`));
};
