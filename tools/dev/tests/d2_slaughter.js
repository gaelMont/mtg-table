// Slaughter the Strong : chaque joueur garde des créatures de puissance totale 4 ou moins, sacrifie les autres (701.21a).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  await h.add('Grizzly Bears','battlefield','p1');await h.add('Grizzly Bears','battlefield','p1');await h.add('Hill Giant','battlefield','p1');
  await h.add('Hill Giant','battlefield','p2');await h.add('Grizzly Bears','battlefield','p2');
  await h.add('Slaughter the Strong','hand','p1');
  h.js(`const e=Z('p1','hand')[0];const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
  const qs=()=>h.js(`pick?pick.qs.map(q=>q.key.split(':')[0]+' '+q.opts.map(o=>o[1]).join('/')+' max'+q.sumMax).join(' ; '):'aucune question'`);
  h.log('questions :',await qs());
  // p1 : les deux ours (4), p2 : le géant (3)
  h.js(`const q=pick.qs;const bears=q[0].opts.filter(o=>/Grizzly/.test(o[1])).map(o=>o[0]);const gi=q[1].opts.filter(o=>/Hill/.test(o[1])).map(o=>o[0]);answer(bears);answer(gi);0`);
  h.log('reste :',h.js(`S.perms.map(q=>q.controller+':'+q.card.name).sort().join(', ')`));
};
