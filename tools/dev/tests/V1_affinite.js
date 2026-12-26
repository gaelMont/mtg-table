// Saheeli, the Gifted : le prochain sort lancé a l'affinité pour les artefacts (702.41a), instances cumulatives (702.41b).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';0`);
  await h.add('Sol Ring','battlefield','p1');await h.add('Ornithopter','battlefield','p1');
  await h.add('Hill Giant','hand','p1');await h.add('Saheeli, the Gifted','hand','p1');
  const cost=()=>h.js(`(()=>{const e=Z('p1','hand').find(x=>x.card.name==='Hill Giant');R=compute(S);return costOf({kind:'cast',card:e.card,from:e.id,fromZone:'hand',player:'p1',xs:[]});})()`);
  const grant=()=>h.js(`(()=>{const c=Z('p1','hand').find(x=>x.card.name==='Saheeli, the Gifted').card;runActions(c.activations[1].actions,{controller:'p1',srcUid:null,name:c.name,params:{},remembered:[]},compute(S).X,[],{},'sah'+(S.nextTs++));R=compute(S);return S.emblems.length;})()`);
  h.log('sans Saheeli :',cost());
  grant();h.log('une activation :',cost());
  grant();h.log('deux activations :',cost());
  h.log('-7 :',h.js(`(()=>{const c=Z('p1','hand').find(x=>x.card.name==='Saheeli, the Gifted').card;const L=S.perms.filter(p=>p.controller==='p1').map(p=>p.uid);runActions(c.activations[2].actions,{controller:'p1',srcUid:null,name:c.name,params:{},remembered:[]},compute(S).X,L,{},'u7');const X=compute(S).X;const T=S.perms.filter(p=>p.card.token);return T.map(p=>p.card.name+(hasKw(X.objs[p.uid],'Haste')?' (célérité)':'')).sort().join(' ; ')+' | exils différés '+(S.delayed||[]).filter(d=>d.step==='end').length;})()`));
};
