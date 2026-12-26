// Ogre Savant : condition d'intervention « si {U} a été dépensé » (603.4), renvoi obligatoire (lui-même s'il est seul).
module.exports=async(W,h)=>{
  const run=async(lands,autre)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';0`);
    for(const l of lands)await h.add(l,'battlefield','p1');
    const b=autre?await h.add('Grizzly Bears','battlefield','p2'):null;
    const s=await h.add('Ogre Savant','hand','p1');
    h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${s}').card,'p1','cast',null,null,'${s}');render();doStack();resolveTop();pushPending();render();0`);
    for(let i=0;i<4&&h.js(`!!pick`);i++)h.js(`if(pick.mode==='check'){pick.sel={'0':[${b?`'${b}'`:"S.perms.find(p=>p.card.name==='Ogre Savant').uid"}]};render();doStack();}0`);
    for(let i=0;i<4&&(h.js(`S.stack.length`)||h.js(`S.pending.length`));i++)h.js(`if(S.stack.length)resolveTop();render();0`);
    h.log(lands.filter(l=>l==='Island').length?'avec {U}':'sans {U}',autre?'':'seul','| champ',h.js(`S.perms.filter(p=>!p.card.types.includes('Land')).map(p=>p.card.name).sort().join(',')`)||'-');
  };
  const M=['Mountain','Mountain','Mountain','Mountain'];
  await run([...M,'Island'],true);
  await run([...M,'Mountain'],true);
  await run([...M,'Island'],false);
};
