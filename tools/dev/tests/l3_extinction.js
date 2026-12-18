// Extinction Event : choix impair/pair, puis exil de chaque créature (tous joueurs) dont la valeur de mana a cette parité ; 0 est pair (202.3)
module.exports=async(W,h)=>{
  const names=()=>h.js(`S.perms.map(q=>q.card.name).sort().join(',')`);
  const cast=async(par)=>{h.js(`S.stack=[];S.active='p1';S.phase='main1';0`);
    await h.jsa(`const c=clone(await dbCard('Extinction Event'));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',src:{card:c,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});return 1`);
    for(let i=0;i<3&&h.js(`S.stack.length`);i++){h.js(`resolveTop();0`);
      while(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.key.startsWith('cp:')?par:(q.a?q.a[0][0]:'yes'))})`);}}};
  const setup=async()=>{h.js(`S.perms=[];S.stack=[];0`);
    await h.add('Grizzly Bears','battlefield','p1');await h.add('Hill Giant','battlefield','p2');await h.add('Serra Angel','battlefield','p2');await h.add('Sol Ring','battlefield','p1');
    await h.jsa(`const c=clone(await dbCard('Grizzly Bears'));c.name='Zero';c.mv=0;c.cost='';addPerm(c,'p2');return 1`);};
  await setup();h.log('départ',await names());
  await cast('odd');h.log('impair',await names());
  await setup();await cast('even');h.log('pair',await names());
};
