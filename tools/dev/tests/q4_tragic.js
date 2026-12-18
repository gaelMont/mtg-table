// Tragic Arrogance : le lanceur choisit, parmi les permanents de chaque joueur, un artefact, une créature, un enchantement et un planeswalker ; le reste (non-terrain) est sacrifié.
module.exports=async(W,h)=>{
  const names=p=>h.js(`S.perms.filter(x=>x.controller==='${p}').map(x=>x.card.name).sort().join(', ')||'rien'`);
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.active='p1';S.phase='main1';0`);
  for(const n of ['Grizzly Bears','Runeclaw Bear','Sol Ring','Mind Stone','Plains'])await h.add(n,'battlefield','p1');
  for(const n of ['Hill Giant','Grizzly Bears','Sol Ring','Plains','Island'])await h.add(n,'battlefield','p2');
  await h.add('Tragic Arrogance','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Tragic Arrogance');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});pushPending();resolveTop();0`);
  const qs=[];
  for(let k=0;k<12&&h.js(`!!pick`);k++){const q=h.js(`pick.qs[pick.i]`);qs.push(q.q.replace(/^.*: /,''));h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'yes')})`);}
  h.log('questions posées :',qs.length);qs.forEach(x=>h.log('  '+x));
  h.log('p1 garde :',await names('p1'));
  h.log('p2 garde :',await names('p2'));
};
