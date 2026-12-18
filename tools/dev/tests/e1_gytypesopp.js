// Nighthawk Scavenger : 1 + nombre de types de cartes parmi les cartes des cimetières adverses (CDA, 604.3 / 613.4a).
module.exports=async(W,h)=>{
  const pw=u=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return o.p+'/'+o.t})()`);
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const u=await h.add('Nighthawk Scavenger','battlefield','p1');
  h.log('cimetières vides :',pw(u));
  await h.add('Grizzly Bears','graveyard','p1');
  h.log('créature dans MON cimetière :',pw(u));
  await h.add('Grizzly Bears','graveyard','p2');
  h.log('créature chez l\'adversaire :',pw(u));
  await h.add('Forest','graveyard','p2');
  await h.add('Lightning Bolt','graveyard','p2');
  h.log('+ terrain, + éphémère :',pw(u));
  await h.add('Sol Ring','graveyard','p2');
  h.log('+ artefact :',pw(u));
  await h.add('Forest','graveyard','p2');
  h.log('+ 2e terrain (même type) :',pw(u));
};
