// Winter, Misanthropic Guide : taille de main des adversaires (délire), ordre d'horodatage (402.2, 613.11)
module.exports=async(W,h)=>{
  const mx=p=>h.js(`String(maxHandOf('${p}'))`);
  await h.add('Reliquary Tower','battlefield','p2');
  await h.add('Winter, Misanthropic Guide');
  h.log('sans délire : p2',mx('p2'),'p1',mx('p1'));
  for(const n of ['Grizzly Bears','Forest','Lightning Bolt','Ornithopter'])await h.add(n,'graveyard','p1');
  h.log('délire (créature, terrain, éphémère, artefact) : p2',mx('p2'),'p1',mx('p1'),'p3',mx('p3'));
  await h.add('Reliquary Tower','battlefield','p2');
  h.log('Reliquary Tower plus récente : p2',mx('p2'));
};
