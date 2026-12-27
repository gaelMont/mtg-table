// Enchanter's Bane : l'enchantement ciblé inflige sa valeur de mana à son contrôleur sauf sacrifice.
module.exports=async(W,h)=>{
  let ans=null;const run=()=>{h.js(`pushPending();render();0`);for(let i=0;i<20&&(h.js(`S.stack.length`)||h.js(`!!pick`));i++){if(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);let v=q.opts?q.opts[0][0]:(q.a?q.a[0][0]:'yes');if(ans&&q.key.startsWith('su:'))v=ans;if(q.key.startsWith('su:'))h.log('  question :',q.q);h.js(`answer(${JSON.stringify(q.pickN?[v]:v)})`);}else h.js(`resolveTop();render();0`);}};
  const go=async(v,target,pid)=>{h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='end';for(const p of S.players)p.life=40;0`);
    await h.add("Enchanter's Bane",'battlefield','p1');if(target)await h.add(target,'battlefield',pid);ans=v;
    h.js(`emit({type:'step',step:'end',player:'p1'});0`);
    if(target)h.js(`S.pending[0].sel=S.perms.filter(p=>p.card.name==='${target.replace(/'/g,'')}').map(p=>p.uid);0`);
    run();h.log(' PV',h.js(`S.players.map(p=>p.life).join('/')`),'perms',h.js(`S.perms.map(p=>p.card.name).sort().join(',')`));};
  h.log('A pas de sacrifice');await go('no','Propaganda','p2');
  h.log('B sacrifice');await go('yes','Propaganda','p2');
  h.log('C seul enchantement : lui-même');await go('no',null);
};
