// Tainted Adversary : « payez {2}{B} autant de fois que vous voulez » puis capacité réflexive : N marqueurs +1/+1 et 2N Zombies avec putréfaction (603.12).
module.exports=async(W,h)=>{
  const reset=async nl=>{h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';0`);for(let i=0;i<nl;i++)await h.add('Swamp','battlefield','p1');};
  const run=async(nl,ans)=>{await reset(nl);const ta=await h.add('Tainted Adversary','battlefield','p1');
    h.js(`pushPending();0`);
    h.js(`const p=S.perms.find(x=>x.uid==='${ta}');const ab=p.card.abilities.find(a=>a.kind==='triggered');S.pending.push({uid:'t'+(S.nextId++),srcUid:p.uid,srcName:p.card.name,controller:'p1',ab:clone(ab),ev:{},src:srcOfObj(compute(S).X.objs[p.uid]),sel:[],remembered:[]});pushPending();0`);
    h.js(`resolveTop();0`);
    let q=0;while(h.js(`!!pick`)&&q++<5){const o=h.js(`pick.qs[pick.i]`);if(ans===0)h.log('options',o.a.map(x=>x[0]).join(','));h.js(`answer(${JSON.stringify(String(ans))})`);}
    if(h.js(`S.pending.length`))h.js(`pushPending();0`);
    h.log('pile',h.js(`S.stack.map(s=>s.name).join(' / ')`));
    if(h.js(`S.stack.length`))h.js(`resolveTop();0`);
    const cnt=h.js(`(S.perms.find(x=>x.uid==='${ta}').counters['+1/+1']||0)`);
    const toks=h.js(`S.perms.filter(x=>x.card.token&&x.card.name.includes('Zombie')).length`);
    const tapped=h.js(`S.perms.filter(x=>x.card.name==='Swamp'&&x.tapped).length`);
    h.log(`${nl} marais, réponse ${ans} : marqueurs`,cnt,'jetons Zombie',toks,'marais engagés',tapped);};
  await run(5,0);
  await run(6,1);
  await run(9,2);
  await run(9,3);
  h.log('jeton : putréfaction',h.js(`(()=>{const X=compute(S).X;const t=S.perms.find(x=>x.card.token&&x.card.name.includes('Zombie'));const o=X.objs[t.uid];return o.p+'/'+o.t+' '+o.abilities.map(a=>a.name||'').filter(Boolean).join(',')+' '+(o.kws||[]).join(',')})()`));
};
