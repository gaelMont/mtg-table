// Anurid Scavenger : payer en mettant une carte du cimetière sous la bibliothèque, sinon sacrifice.
module.exports=async(W,h)=>{
  for(const gy of [1,0]){h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';for(const z of ['library','graveyard'])Z('p1',z).length=0;0`);
    await h.add('Island','library','p1');if(gy)await h.add('Opt','graveyard','p1');await h.add('Anurid Scavenger','battlefield','p1');
    h.js(`emit({type:'step',step:'upkeep',player:'p1'},compute(S).X);pushPending();resolveTop();0`);
    for(let i=0;i<4&&h.js('!!pick');i++){const q=h.js('JSON.stringify(pick.qs[pick.i])');h.log('question',q.slice(0,160));const d=JSON.parse(q);const v=d.opts?[d.opts[0][0]]:(d.a.find(x=>x[0]==='pay'||x[0]==='yes')||d.a[0])[0];h.js(`answer(${JSON.stringify(v)})`);}
    h.log('cimetière avant',gy,'champ',h.js(`S.perms.length`),'dessous',h.js(`Z('p1','library').at(-1).card.name`));}
};
