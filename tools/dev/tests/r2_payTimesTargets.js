// Spectral Adversary : payer {1}{U} N fois, puis réflexive : N marqueurs et jusqu'à N autres cibles passent hors phase (603.12, 702.26).
module.exports=async(W,h)=>{
  const run=async(nl,ans,nt)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';0`);
    for(let i=0;i<nl;i++)await h.add('Island','battlefield','p1');
    const b1=await h.add('Grizzly Bears','battlefield','p2');const b2=await h.add('Grizzly Bears','battlefield','p2');const b3=await h.add('Grizzly Bears','battlefield','p2');
    const ta=await h.add('Spectral Adversary','battlefield','p1');
    h.js(`const p=S.perms.find(x=>x.uid==='${ta}');const ab=p.card.abilities.find(a=>a.kind==='triggered');S.pending.push({uid:'t'+(S.nextId++),srcUid:p.uid,srcName:p.card.name,controller:'p1',ab:clone(ab),ev:{},src:srcOfObj(compute(S).X.objs[p.uid]),sel:[],remembered:[]});pushPending();0`);
    h.js(`resolveTop();0`);
    let q=0;while(h.js(`!!pick`)&&q++<5)h.js(`answer(${JSON.stringify(String(ans))})`);
    const bs=[b1,b2,b3];
    if(h.js(`S.pending.length`)){h.log('max cibles',h.js(`pendMax(S.pending[0])`));
      for(const u of bs.slice(0,nt))h.js(`const t=S.pending[0];if(t.sel.length<pendMax(t))t.sel.push('${u}');0`);
      h.js(`pushPending();0`);}
    if(h.js(`S.stack.length`))h.js(`resolveTop();0`);
    h.log(`${nl} îles, ${ans} fois : marqueurs`,h.js(`(S.perms.find(x=>x.uid==='${ta}').counters['+1/+1']||0)`),'hors phase',h.js(`S.perms.filter(x=>x.phasedOut).length`));
  };
  await run(4,0,0);
  await run(4,1,1);
  await run(4,2,3);
  await run(6,3,2);
};
