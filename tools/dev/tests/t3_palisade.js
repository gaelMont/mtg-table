// Raise the Palisade : type choisi, les créatures d'un autre type retournent en main (changelin et Sol Ring non concernés).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  await h.add('Grizzly Bears','battlefield','p1');await h.add('Hill Giant','battlefield','p2');await h.add('Changeling Outcast','battlefield','p2');await h.add('Sol Ring','battlefield','p1');
  await h.jsa(`const c=clone(await dbCard('Raise the Palisade'));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',src:{card:c,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});return 1`);
  for(let i=0;i<3&&h.js(`S.stack.length`);i++){h.js(`resolveTop();0`);
    while(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.a?q.a[0][0]:'Bear')})`);}}
  h.log('champ',h.js(`S.perms.map(q=>q.card.name).sort().join(',')`));
  h.log('main p2',h.js(`Z('p2','hand').map(e=>e.card.name).join(',')`));
};
