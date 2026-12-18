// Ancestral Anger : +X/+0 et piétinement, X = 1 + exemplaires dans TON cimetière (le sort en résolution n'y est pas, 608.2n), puis pioche 1.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;0`);
  for(let i=0;i<8;i++)await h.add('Island','library','p1');
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  const run=async()=>{
    await h.add('Ancestral Anger','hand','p1');
    const b=await h.js(`Z('p1','hand').length`);
    h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Ancestral Anger');Z('p1','hand').splice(Z('p1','hand').indexOf(e),1);const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['${bear}'],targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
    const o=await h.js(`(()=>{const o=compute(S).X.objs['${bear}'];return o.p+'/'+o.t+' piétinement:'+(JSON.stringify(o.kws||o.abilities||[]).includes('Trample'))})()`);
    h.log(' puissance/endurance',o,'| cartes en main',(await h.js(`Z('p1','hand').length`))-(b-1));
  };
  await run();
  await h.add('Ancestral Anger','graveyard','p1');
  await h.add('Ancestral Anger','graveyard','p2');
  h.js(`S.stack=[];S.pending=[];0`);
  await run();
};
