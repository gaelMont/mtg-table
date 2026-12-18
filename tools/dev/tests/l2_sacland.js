// Lake of the Dead, Heart of Yavimaya, Soldevi Excavations : sacrifier le terrain demandé à la place, sinon cimetière (614.1a, 701.21a)
module.exports=async(W,h)=>{
  const st=()=>h.js(`'champ '+S.perms.filter(p=>p.controller==='p1').map(p=>p.card.name+(p.tapped?'(engagé)':'')).sort().join(',')+' ; cimetière '+Z('p1','graveyard').map(e=>e.card.name).sort().join(',')+' ; pick '+(!!pick)`);
  const enter=n=>{h.js(`const e=Z('p1','hand').find(x=>x.card.name==='${n}');takeCard(e.id);cardToBattlefield(e,'p1');0`);};
  const ans=u=>h.js(`const q=pick.qs[0];const key=q.key;pick.done({[key]:${u?`[q.opts.find(o=>/${u}/.test(o[1]))[0]]`:'[]'}});pick=null;0`);
  const reset=()=>h.js(`S.perms=[];S.pending=[];S.stack=[];pick=null;for(const pl of ['p1'])for(const z of ['hand','graveyard'])Z(pl,z).length=0;0`);
  for(const [n,land] of [['Lake of the Dead','Swamp'],['Heart of Yavimaya','Forest']]){
    reset();await h.add(n,'hand','p1');await h.add(n,'hand','p1');await h.add(n,'hand','p1');
    h.log(n,'A sans',land);enter(n);h.log(' ',await st());
    await h.add(land,'battlefield','p1');await h.add('Plains','battlefield','p1');
    h.log(n,'B refus');enter(n);h.log(' choix :',h.js(`pick.qs[0].opts.map(o=>o[1]).join(',')`));ans(null);h.log(' ',await st());
    h.log(n,'C sacrifice');enter(n);ans(land);h.log(' ',await st());
  }
  reset();const n='Soldevi Excavations';await h.add(n,'hand','p1');await h.add(n,'hand','p1');
  const isl=await h.add('Island','battlefield','p1');h.js(`S.perms.find(p=>p.uid==='${isl}').tapped=true;0`);
  h.log(n,'A seulement une Île engagée');enter(n);h.log(' ',await st());
  await h.add('Island','battlefield','p1');
  h.log(n,'B une Île dégagée');enter(n);h.log(' choix :',h.js(`pick.qs[0].opts.length`));ans('Island');h.log(' ',await st());
};
