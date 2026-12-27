// Whirlpool Whelm : affrontement puis renvoi en main, ou dessus de la bibliothèque au choix si gagné.
module.exports=async(W,h)=>{
  for(const [mine,theirs,top] of [['Craw Wurm','Forest',true],['Craw Wurm','Forest',false],['Forest','Craw Wurm',true]]){
    h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';S.players.forEach(p=>{for(const z of ['hand','library','graveyard'])Z(p.id,z).length=0;});0`);
    const t=await h.add('Grizzly Bears','battlefield','p2');await h.add(mine,'library','p1');await h.add(theirs,'library','p2');
    const w=await h.add('Whirlpool Whelm','hand','p1');
    h.js(`(()=>{const l=locate('${w}');openCheck(l.e.card,'p1','cast',null,null,'${w}');pick.sel={'0':['${t}']};doStack();})();0`);
    const qs=h.js(`(()=>{const out=[];let g=0;while((S.stack.length||pick)&&g++<20){if(pick){const q=pick.qs?.[pick.i];if(!q){pick=null;continue;}out.push(q.key.split(':')[0]);const o=(q.opts||q.a||[]).map(x=>x[0]);const v=q.key.startsWith('my')?o[${top?0:1}]:o[0];answer(q.pickN?[v]:v);}else resolveTop();}return out.join(',')})()`);
    h.log(mine,'contre',theirs,'; questions',qs,'; main p2 :',h.js(`Z('p2','hand').map(e=>e.card.name).join()||'vide'`),'; dessus p2 :',h.js(`Z('p2','library')[0]?.card.name`));
  }
};
