// Nimble Obstructionist : cyclé, contrecarre une capacité activée ou déclenchée que tu ne contrôles pas (702.29, 701.6)
module.exports=async(W,h)=>{
  await h.js(`S.perms=[];S.stack=[];S.pending=[];0`);
  const f=JSON.parse(await h.jsa(`const c=await dbCard('Nimble Obstructionist');return JSON.stringify(c.abilities.find(a=>a.kind==='triggered').target)`));
  await h.js(`S.stack.push({uid:'sA',kind:'ability',controller:'p2',name:'x'},{uid:'sB',kind:'trigger',controller:'p2',name:'y'},{uid:'sC',kind:'ability',controller:'p1',name:'z'},{uid:'sD',kind:'spell',controller:'p2',card:{name:'Opt',types:['Instant']},name:'Opt'});0`);
  for(const u of ['sA','sB','sC','sD']){
    const r=await h.js(`JSON.stringify(legalAny('S:${u}',${JSON.stringify(f)},{controller:'p1'},R.X,'self').ok)`);
    h.log(u,r);
  }
  // résolution : la capacité adverse ciblée est contrecarrée
  await h.js(`S.stack=S.stack.filter(x=>x.uid==='sA');S.stack[0].units=[];S.stack[0].src=null;0`);
  const id=await h.add('Nimble Obstructionist','graveyard','p1');
  await h.jsa(`const c=Z('p1','graveyard')[0].card;selfTrig(c,'p1','cycled',undefined,'${id}');return 1`);
  h.log('déclencheur en attente',await h.js(`S.pending.length`));
};
