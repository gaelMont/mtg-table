// Landwalk qualifié (702.14a, 702.14c) : terrain légendaire, terrain artefact, domaine (Magnigoth Treefolk).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';0`);
  const L=await h.add('Livonya Silone','battlefield','p1'),M=await h.add('Magnigoth Treefolk','battlefield','p1');
  await h.add('Forest','battlefield','p1');
  const B=await h.add('Grizzly Bears','battlefield','p2');
  const ok=(a)=>h.js(`(()=>{const X=compute(S).X;const bp=S.perms.find(x=>x.uid==='${B}');return canBlock(bp,X.objs['${B}'],X.objs['${a}'],X).filter(t=>/landwalk/.test(t)).length?'ne peut pas etre bloquee':'blocable'})()`);
  h.log('Livonya, sans terrain legendaire :',ok(L));
  await h.add('Karakas','battlefield','p2');
  h.log('Livonya, Karakas (legendaire) adverse :',ok(L));
  h.log('Magnigoth, aucun terrain adverse :',ok(M));
  await h.add('Forest','battlefield','p2');
  h.log('Magnigoth, Foret adverse (il controle une Foret) :',ok(M));
};
