// Wild Ricochet : nouvelles cibles pour le sort ciblé (115.7), puis copie avec de nouvelles cibles possibles (707.10c)
module.exports=async(W,h)=>{
  await h.add('Lightning Bolt','hand','p2');await h.add('Wild Ricochet','hand','p1');
  h.js(`const e=Z('p2','hand').find(x=>x.card.name==='Lightning Bolt');takeCard(e.id);const c=e.card;S.stack.push({uid:'sb',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p2',src:e,srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:['P:p1'],targets2:[]}],params:{},forced:false,thisAb:null});0`);
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Wild Ricochet');takeCard(e.id);const c=e.card;S.stack.push({uid:'sr',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:['S:sb'],targets2:[]}],params:{},forced:false,thisAb:null});0`);
  const tg=()=>h.js(`S.stack.map(x=>x.name+' -> '+x.units.map(u=>u.targets.join(',')).join('/')).join(' | ')`);
  h.log('avant',await tg());
  h.js(`resolveTop();const A={};for(const q of (pick&&pick.qs)||[]){A[q.key]=q.key.startsWith('ct:')?['P:p2']:q.key.startsWith('nt:')?['P:p1']:[];}pick=null;resolveTop(A);0`);
  h.log('après Wild Ricochet',await tg());
  h.js(`while(S.stack.length){const t=S.stack[S.stack.length-1];resolveTop({});}0`);
  h.log('PV',h.js(`'p1 '+S.players[0].life+' ; p2 '+S.players[1].life`));
};
