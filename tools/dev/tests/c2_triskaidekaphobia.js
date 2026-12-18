// Triskaidekaphobia : « chaque joueur qui a exactement 13 PV perd la partie » (104.3e), puis chaque joueur gagne ou perd 1 PV.
module.exports=async(W,h)=>{
  const run=async(mode,l1,l2)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.players.forEach(p=>{p.lost=false});P_('p1').life=${l1};P_('p2').life=${l2};0`);
    await h.add('Triskaidekaphobia','battlefield','p1');
    h.js(`emit({type:'step',step:'upkeep',player:'p1'});S.pending.forEach(t=>{t.mode=${mode}});pushPending();0`);
    for(let i=0;i<6&&(h.js(`!!pick`)||h.js(`S.stack.length`));i++){
      if(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i].key`);h.js(q==='may'?`answer('yes')`:`answer([pick.qs[pick.i].opts[0][0]])`);}
      else h.js(`resolveTop();0`);}
    h.log(`mode ${mode+1}, PV ${l1}/${l2} : PV`,h.js(`P_('p1').life+'/'+P_('p2').life`),'; perdu',h.js(`S.players.filter(p=>p.lost).map(p=>p.id).join(',')||'personne'`));
  };
  await run(0,13,20);
  await run(1,13,20);
  await run(0,20,13);
  await run(0,13,13);
  await run(1,12,14);
};
