// Voracious Dragon : deux fois le nombre de gobelins dévorés (702.82b), même si le dragon a quitté le champ de bataille.
module.exports=async(W,h)=>{
  for(const [noms,quitte] of [[['Raging Goblin','Raging Goblin','Grizzly Bears'],false],[['Raging Goblin'],true],[['Grizzly Bears'],false]]){
    h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';P_('p2').life=40;Z('p1','hand').length=0;0`);
    for(const n of noms)await h.add(n,'battlefield','p1');
    const c=await h.add('Voracious Dragon','hand','p1');
    h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${c}').card,'p1','cast',null,null,'${c}');pick.autopay=false;render();doStack();resolveTop();render();0`);
    for(let k=0;k<5&&h.js(`!!pick?.qs`);k++){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?q.opts.map(o=>o[0]):q.a[0][0])})`);}
    h.js(`pushPending();render();0`);
    if(h.js(`!!pick`))h.js(`pick.sel={'0':['P:p2']};render();doStack();0`);
    else h.js(`{const s=S.stack[S.stack.length-1];if(s&&s.units&&s.units[0])s.units[0].targets=['P:p2'];}0`);
    if(quitte)h.js(`S.perms=S.perms.filter(p=>p.card.name!=='Voracious Dragon');0`);
    h.js(`S.stack.length&&resolveTop();render();pick=null;0`);
    h.log(noms.join(', '),quitte?'(dragon parti)':'','| PV p2',h.js(`P_('p2').life`));
  }
};
