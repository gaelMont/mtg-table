// Change of Fortune : pioche autant que de cartes défaussées ce tour-ci (dont la main défaussée par le sort)
module.exports=async(W,h)=>{
  for(let i=0;i<3;i++)await h.add('Forest','hand','p1');for(let i=0;i<8;i++)await h.add('Forest','library','p1');
  h.js(`const l=Z('p1','hand')[0];const t=takeCard(l.id);moveEntry(t,'graveyard');discardEv('p1',t.e.card);0`);
  await h.jsa(`const c=clone(await dbCard('Change of Fortune'));S.stack.push({uid:'cf',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:null,units:[{...unitOf(c.spell,''),targets:[]}],params:{}});resolveTop();return 1;`);
  h.log('main',h.js(`Z('p1','hand').length`),'défaussées',h.js(`S.ts.discards.p1`));
};
