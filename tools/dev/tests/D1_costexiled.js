// Dollhouse of Horrors : jeton copie de la carte exilée en coût (707.9d)
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{p.life=40;Z(p.id,'graveyard').length=0;Z(p.id,'hand').length=0;Z(p.id,'exile').length=0;});render();0`);
  const answer=()=>{for(let g=0;g<6&&h.js(`!!pick?.qs`);g++){const q=h.js(`pick.qs[pick.i]`);const v=q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):(q.a?q.a[0][0]:'y');h.js(`answer(${JSON.stringify(v)})`);}};
  const run=()=>{for(let g=0;g<8&&h.js(`!!(S.pending.length||S.stack.length)`);g++){h.js(`if(S.pending.length)pushPending();render();0`);answer();h.js(`if(S.stack.length)resolveTop();render();0`);answer();}};
  const open=(id,extra='')=>h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${id}').card,'p1','cast',null,null,'${id}');${extra};render();doStack();0`);
  for(const name of ['Grizzly Bears','Tarmogoyf']){reset();const dh=await h.add('Dollhouse of Horrors','battlefield','p1');const g=await h.add(name,'graveyard','p1');
    h.js(`openCheck(null,null,'ability','${dh}',0);pick.xs=[['${g}']];render();doStack();resolveTop();render();0`);
    const show=()=>h.js(`render();S.perms.filter(p=>p.card.token).map(p=>{const o=R.X.objs[p.uid];return o.name+' '+o.p+'/'+o.t+' '+o.types.join(' ')+' '+o.sub.join(' ')+' célérité='+o.abilities.some(a=>a.name==='Haste')}).join(' ; ')||'aucun'`);
    h.log(name,':',show(),'; exil =',h.js(`Z('p1','exile').length`));}
};
