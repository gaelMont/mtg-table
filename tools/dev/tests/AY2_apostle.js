// Apostle's Blessing : protection contre les artefacts ou une couleur, choisie à la résolution (702.16) ; l'Équipement se détache (704.5n)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;0`);
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  const eq=await h.add('Bonesplitter','battlefield','p1');
  h.js(`S.perms.find(x=>x.uid==='${eq}').attachedTo='${bear}';render();0`);
  const acts=`(await dbCard("Apostle's Blessing")).spell.actions`;
  h.log('choix :',await h.jsa(`const qs=[];qAct((${acts})[0],{controller:'p1',params:{}},compute(S).X,[],'k',qs);return qs.map(q=>q.a.map(x=>x[0]).join('')).join('|')`));
  await h.jsa(`S.pending.push({uid:'t1',srcUid:'${bear}',controller:'p1',ab:{kind:'triggered',text:'bénédiction',target:{types:['Creature']},do:${acts}},ev:{},src:{controller:'p1',colors:['W'],types:['Instant'],name:"Apostle's Blessing",kws:[]},sel:['${bear}']});pushPending();resolveTop(new Proxy({},{get:(t,k)=>String(k).startsWith('cp:')?'A':undefined}));render();return 1`);
  h.log('qualités :',h.js(`protQualities(compute(S).X.objs['${bear}']).join(',')`));
  h.log('Équipement détaché :',h.js(`!S.perms.find(x=>x.uid==='${eq}').attachedTo`));
};
