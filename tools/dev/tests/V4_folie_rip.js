// Folie face à Rest in Peace / Leyline of the Void (702.35a, 616.1) : la folie reste proposée, refusée la carte est exilée.
module.exports=async(W,h)=>{
  for(const [hate,pid] of [[null,'p1'],['Rest in Peace','p2'],['Leyline of the Void','p2']]){
    h.js(`S.perms=[];S.stack=[];S.pending=[];for(const z of ['hand','graveyard','exile'])Z('p1',z).length=0;0`);
    if(hate)await h.add(hate,'battlefield',pid);
    for(const way of ['effet','coût']){
      const d=await h.add('Fiery Temper','hand','p1');h.js(`Z('p1','graveyard').length=0;Z('p1','exile').length=0;S.pending=[];0`);
      h.js(way==='effet'?`discardMove(takeCard('${d}'),'p1');render()`:`payCostNow('p1','Discard<1/Card>',compute(S).X,0,['${d}']);render()`);
      const t=h.js(`S.pending.filter(t=>/folie/.test(t.srcName)).length+S.stack.filter(t=>/folie/.test(t.name)).length`);
      h.js(`if(S.pending.length)pushPending();resolveTop();render();0`);
      const open=h.js(`!!Z('p1','exile')[0]?.madnessOpen`);
      h.js(`(()=>{const b=document.createElement('button');b.dataset.act='madno';b.dataset.c='${d}';document.body.appendChild(b);b.click();b.remove()})()`);
      h.log(hate||'sans',way,'| folie',t,'| lançable',open,'| refusée → cimetière',h.js(`Z('p1','graveyard').length`),'exil',h.js(`Z('p1','exile').length`));
    }
  }
};
