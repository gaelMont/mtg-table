// Draconic Roar : Dragon contrôlé au lancement (601.2) ou carte Dragon révélée
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{p.life=40;Z(p.id,'graveyard').length=0;Z(p.id,'hand').length=0;Z(p.id,'exile').length=0;});render();0`);
  const answer=()=>{for(let g=0;g<6&&h.js(`!!pick?.qs`);g++){const q=h.js(`pick.qs[pick.i]`);const v=q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):(q.a?q.a[0][0]:'y');h.js(`answer(${JSON.stringify(v)})`);}};
  const run=()=>{for(let g=0;g<8&&h.js(`!!(S.pending.length||S.stack.length)`);g++){h.js(`if(S.pending.length)pushPending();render();0`);answer();h.js(`if(S.stack.length)resolveTop();render();0`);answer();}};
  const open=(id,extra='')=>h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${id}').card,'p1','cast',null,null,'${id}');${extra};render();doStack();0`);
  const t=async(label,{dragon,reveal,leave})=>{reset();const b=await h.add('Serra Angel','battlefield','p2');
    let d=null;if(dragon)d=await h.add('Shivan Dragon','battlefield','p1');
    let c=null;if(reveal)c=await h.add('Shivan Dragon','hand','p1');
    const id=await h.add('Draconic Roar','hand','p1');
    open(id,`pick.sel={'0':['${b}']};pick.optSel=${reveal?'[0]':'[]'};pick.xs=${reveal?`[['${c}']]`:'[]'}`);
    if(leave)h.js(`removePerm('${d}','gy',R.X);render();0`);
    h.js(`resolveTop();render();0`);h.log(label,'PV p2 =',h.js(`S.players[1].life`),'; Ange en jeu =',h.js(`S.perms.some(p=>p.uid==='${b}')`));};
  await t('rien :',{});
  await t('Dragon contrôlé :',{dragon:1});
  await t('Dragon parti avant résolution :',{dragon:1,leave:1});
  await t('carte Dragon révélée :',{reveal:1});
};
