// Steamcore Weird : condition « si {R} a été dépensé » sur une capacité d'arrivée (603.4, 608.2h).
module.exports=async(W,h)=>{
  const run=async(lands,leave)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';P_('p2').life=20;0`);
    for(const l of lands)await h.add(l,'battlefield','p1');
    const s=await h.add('Steamcore Weird','hand','p1');
    h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${s}').card,'p1','cast',null,null,'${s}');render();doStack();resolveTop();render();0`);
    for(let i=0;i<4&&h.js(`!!pick`);i++)h.js(`if(pick.mode==='check'){pick.sel={'0':['P:p2']};render();doStack();}0`);
    if(leave)h.js(`pushPending();S.perms=S.perms.filter(p=>p.card.name!=='Steamcore Weird');render();0`);
    h.js(`pushPending();render();0`);
    h.log(lands.join(',')+(leave?' (créature partie)':''),'| pile',h.js(`S.stack.length`),'| attente',h.js(`S.pending.length`));
    for(let i=0;i<4&&(h.js(`S.stack.length`)||h.js(`S.pending.length`));i++)h.js(`if(S.stack.length){const t=S.stack[S.stack.length-1];if(t.units&&t.units[0])t.units[0].targets=['P:p2'];resolveTop();}render();0`);
    h.log(' PV p2',h.js(`P_('p2').life`));
  };
  await run(['Island','Island','Island','Mountain']);
  await run(['Island','Island','Island','Island']);
  await run(['Island','Island','Island','Mountain'],true);
};
