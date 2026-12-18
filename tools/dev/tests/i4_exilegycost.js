// Psychatog : exiler deux cartes de son cimetière comme coût donne +1/+1 (118.3, 602.2).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';S.turn=5;0`);
  const p=await h.add('Psychatog','battlefield','p1');
  await h.add('Lightning Bolt','graveyard','p1');await h.add('Giant Growth','graveyard','p1');
  h.log('coût de la 2e activation :',await h.js(`JSON.stringify(S.perms.find(x=>x.uid==='${p}').card.activations[1].extra)`));
  h.log('cimetière p1 :',await h.js(`Z('p1','graveyard').length`));
};
