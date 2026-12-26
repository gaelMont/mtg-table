// « une ou plusieurs cartes / permanents » : deux coûts payés l'un après l'autre sont deux événements distincts (603.2c)
module.exports=async(W,h)=>{
  const imp=await h.add('Nefarious Imp');await h.add('Captain Howler, Sea Scourge');
  const t1=await h.js("addPerm({name:'Treasure',types:['Artifact'],sub:['Treasure'],token:true,abilities:[{kind:'mana',text:'{T}, Sacrifice this artifact: Add one mana of any color.'}]},'p1').uid");const t2=await h.js("addPerm({name:'Treasure',types:['Artifact'],sub:['Treasure'],token:true,abilities:[{kind:'mana',text:'{T}, Sacrifice this artifact: Add one mana of any color.'}]},'p1').uid");
  await h.add('Grizzly Bears','hand');await h.add('Grizzly Bears','hand');
  const nb=n=>h.js(`S.pending.filter(t=>t.srcName===${JSON.stringify(n)}).length`);
  for(const u of [t1,t2])h.js(`R={X:compute(S).X};doManaAb('${u}',0,['W'])`);
  h.log('Imp après 2 sacrifices de mana :',nb('Nefarious Imp'));
  for(let i=0;i<2;i++)h.js(`payCostNow('p1','Discard<1/Card>',compute(S).X)`);
  h.log('Howler après 2 défausses en coût :',nb('Captain Howler, Sea Scourge'));
};
