// Oran-Rief Hydra : un terrain donne 1 marqueur, une Forêt en donne 2 (condition sur l'objet de l'événement).
module.exports=async(W,h)=>{
  const drain=()=>{for(let i=0;i<4&&h.js(`S.stack.length`);i++){h.js(`resolveTop();0`);
    while(h.js(`!!pick`)){h.js(`answer('yes')`);}}};
  const cnt=()=>h.js(`S.perms.find(q=>q.card.name==='Oran-Rief Hydra').counters['+1/+1']||0`);
  h.js(`S.perms=[];0`);
  await h.add('Oran-Rief Hydra','battlefield','p1');
  const land=async(n,pl)=>{const u=await h.add(n,'battlefield',pl);h.js(`emit({type:'etb',uid:'${u}',player:'${pl}'});pushPending();0`);drain();};
  await land('Mountain','p1');h.log('A Montagne',cnt());
  await land('Forest','p1');h.log('B Foret',cnt());
  await land('Forest','p2');h.log('C Foret adverse',cnt());
};
