// Aunt May : 1 PV pour chaque autre créature qui arrive ; marqueur +1/+1 seulement sur une Araignée.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  await h.add('Aunt May','battlefield','p1');
  const go=async(n,leave)=>{const l0=h.js(`P_('p1').life`);
    const u=await h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));const id=putCard('p1','hand',c).id;const l=takeCard(id);const q=cardToBattlefield(l.e,'p1',{});render();return q.uid||q;`);
    h.js(`if(S.pending.length)pushPending();0`);
    if(leave)h.js(`const l=S.perms.findIndex(p=>p.uid==='${u}');S.perms.splice(l,1);render();0`);
    h.js(`for(let i=0;i<4&&S.stack.length;i++)resolveTop();render();0`);
    h.log(n,leave?'(partie avant résolution)':'','PV +'+(h.js(`P_('p1').life`)-l0),'marqueurs',h.js(`JSON.stringify(S.perms.find(p=>p.uid==='${u}')?.counters||null)`));};
  await go('Grizzly Bears');await go('Giant Spider');await go('Giant Spider',true);
};
