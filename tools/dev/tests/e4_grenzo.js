// Grenzo : la carte du dessous va au cimetière ; créature de force <= celle de Grenzo : elle arrive sur le champ de bataille.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];0`);
  const g=await h.add('Grenzo, Dungeon Warden','battlefield','p1');
  h.js(`const p=S.perms.find(x=>x.card.name==='Grenzo, Dungeon Warden');p.counters={'+1/+1':2};0`);
  h.log('force de Grenzo :',h.js(`compute(S).X.objs[S.perms.find(x=>x.card.name==='Grenzo, Dungeon Warden').uid].p`));
  const run=async(bottom)=>{h.js(`S.perms=S.perms.filter(x=>x.card.name==='Grenzo, Dungeon Warden');Z('p1','library').length=0;Z('p1','graveyard').length=0;0`);
    await h.add(bottom,'library','p1');
    h.js(`Z('p1','library').reverse();0`);
    await h.jsa(`const p=S.perms.find(x=>x.card.name==='Grenzo, Dungeon Warden');const c=p.card;const ab=(c.activations||[])[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:c.name,text:ab.label,card:c,controller:'p1',owner:'p1',srcUid:p.uid,units:[{...unitOf(ab,''),targets:[],targets2:[]}],params:{}});resolveTop();return 0`);
    h.log(' ',bottom,': champ',h.js(`S.perms.filter(x=>x.card.name==='${bottom}').length`),'cimetière',h.js(`Z('p1','graveyard').filter(x=>x.card.name==='${bottom}').length`));};
  h.log('A creature de force 2 (<= 4)');await run('Grizzly Bears');
  h.log('B creature de force 4 (= 4)');await run('Serra Angel');
  h.log('C creature de force 6 (> 4)');await run('Craw Wurm');
  h.log('D non creature');await run('Forest');
};
