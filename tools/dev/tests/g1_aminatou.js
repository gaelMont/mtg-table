// Aminatou, the Fateshifter : -6, rotation du contrôle des permanents non terrain dans une direction (613.1b, 701.12).
module.exports=async(W,h)=>{
  h.js(`for(const n of [3,4])S.players.push({id:'p'+n,name:'J'+n,life:40,zones:{hand:[],library:freshLib(),graveyard:[],exile:[]}});0`);
  const snap=()=>h.js(`S.players.map(pl=>{const X=compute(S).X;return pl.id+':'+Object.values(X.objs).filter(o=>o.controller===pl.id&&S.perms.some(p=>p.uid===o.uid)).map(o=>o.name).sort().join('+')}).join(' ; ')`);
  const run=async(dir)=>{
    h.js(`S.perms=[];S.effects=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';0`);
    const am=await h.add('Aminatou, the Fateshifter','battlefield','p1');
    await h.add('Forest','battlefield','p1');await h.add('Grizzly Bears','battlefield','p1');
    await h.add('Llanowar Elves','battlefield','p2');await h.add('Island','battlefield','p2');
    await h.add('Sol Ring','battlefield','p3');
    h.log('direction',dir);h.log(' avant',await snap());
    h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${am}');const e=p.card.activations[2];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:e});resolveTop();return 1})()`);
    for(let i=0;i<3&&h.js(`!!pick`);i++)h.js(`answer(['${dir}'])`);
    h.log(' apres',await snap());
  };
  await run('left');await run('right');
  const act=(am,i,tg)=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${am}');const e=p.card.activations[${i}];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:${JSON.stringify(tg)},targets2:[]}],params:{},forced:false,thisAb:e});resolveTop();return 1})()`);
  h.js(`S.perms=[];S.effects=[];S.stack=[];pick=null;S.active='p1';S.phase='main1';0`);
  const am=await h.add('Aminatou, the Fateshifter','battlefield','p1');
  const b=await h.add('Grizzly Bears','battlefield','p1');
  h.js(`S.perms.find(x=>x.uid==='${b}').counters['+1/+1']=2;0`);
  h.log('-1 sur Grizzly Bears (2 marqueurs)');act(am,1,[b]);
  for(let i=0;i<3&&h.js(`!!pick`);i++)h.js(`answer([])`);
  h.log(' bf p1',await h.js(`S.perms.filter(p=>p.controller==='p1').map(p=>p.card.name+' marqueurs '+(p.counters['+1/+1']||0)).sort().join(' | ')`));
  await h.add('Plains','hand','p1');await h.add('Island','library','p1');
  h.log('+1');act(am,0,[]);
  for(let i=0;i<3&&h.js(`!!pick`);i++)h.js(`answer([pick.qs[pick.i].opts[0][0]])`);
  h.log(' main',await h.js(`Z('p1','hand').length`),' dessus bib',await h.js(`Z('p1','library')[0].card.name`));
};
