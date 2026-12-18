// Cursed Rack : taille maximale de main du joueur choisi (402.2) ; effets fixant un nombre : le plus récent l'emporte (ruling 2009-10-01).
module.exports=async(W,h)=>{
  const rack=await h.add('Cursed Rack','battlefield','p1');
  await h.js(`S.perms.find(p=>p.uid===${JSON.stringify(rack)}).params.chosenPlayer='p2';render();`);
  const mh=pid=>h.js(`playerRule('maxHand','${pid}')`);
  h.log('joueur choisi p2',await mh('p2'),'| p1',await mh('p1'));
  await h.add('Null Profusion','battlefield','p2');
  await h.js('render();');
  h.log('Null Profusion arrivé après : p2',await mh('p2'));
};
