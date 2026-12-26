// Desolation Giant : tes autres créatures, ou toutes les autres si kické (dernière information connue)
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{p.life=40;Z(p.id,'graveyard').length=0;Z(p.id,'hand').length=0;Z(p.id,'exile').length=0;});render();0`);
  const answer=()=>{for(let g=0;g<6&&h.js(`!!pick?.qs`);g++){const q=h.js(`pick.qs[pick.i]`);const v=q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):(q.a?q.a[0][0]:'y');h.js(`answer(${JSON.stringify(v)})`);}};
  const run=()=>{for(let g=0;g<8&&h.js(`!!(S.pending.length||S.stack.length)`);g++){h.js(`if(S.pending.length)pushPending();render();0`);answer();h.js(`if(S.stack.length)resolveTop();render();0`);answer();}};
  const open=(id,extra='')=>h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${id}').card,'p1','cast',null,null,'${id}');${extra};render();doStack();0`);
  for(const [label,k,leave] of [['sans kick',false,0],['kické',true,0],['kické puis parti',true,1]]){reset();
    await h.add('Grizzly Bears','battlefield','p1');await h.add('Serra Angel','battlefield','p2');
    const id=await h.add('Desolation Giant','hand','p1');
    open(id,`pick.kicked=${k}`);h.js(`resolveTop();render();pushPending();0`);
    if(leave)h.js(`removePerm(S.perms.find(p=>p.card.name==='Desolation Giant').uid,'gy',R.X);render();0`);
    h.js(`resolveTop();render();0`);
    h.log(label,':',h.js(`S.perms.map(p=>p.card.name).sort().join(', ')||'vide'`));}
};
