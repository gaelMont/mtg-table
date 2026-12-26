// Ruxa : +1/+1 et blessures comme non bloquée pour les créatures sans capacité ; retour d'une créature sans capacité.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const r=await h.add('Ruxa, Patient Professor','battlefield','p1');
  const g=await h.add('Grizzly Bears','battlefield','p1');const s=await h.add('Serra Angel','battlefield','p1');const o=await h.add('Grizzly Bears','battlefield','p2');
  const pt=u=>h.js(`R.X.objs['${u}'].p+'/'+R.X.objs['${u}'].t+' nonbloquée '+asUnbOk('${u}',R.X)`);
  h.log('ours',pt(g),'| ange',pt(s),'| ours adverse',pt(o),'| Ruxa',pt(r));
  await h.add('Levitation','battlefield','p1');h.log('ours avec vol accordé',pt(g));
  await h.add('Grizzly Bears','graveyard','p1');await h.add('Serra Angel','graveyard','p1');await h.add('Grizzly Bears','graveyard','p2');
  h.js(`S.pending=[];emit({type:'etb',uid:'${r}'},R.X);0`);
  h.log('cibles',h.js(`const so=S.pending[0];JSON.stringify(so&&so.ab.target.filter)`),h.js(`S.pending.length`));
  h.js(`const e=Z('p1','graveyard').find(x=>x.card.name==='Grizzly Bears');S.pending[0].sel=['Z:'+e.id];pushPending();render();resolveTop();0`);
  h.log('main p1',h.js(`Z('p1','hand').map(e=>e.card.name).join(', ')`));
};
