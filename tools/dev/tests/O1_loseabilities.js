// Tishana's Tidebinder : contre une capacité, la source perd ses capacités tant que le Tidebinder reste (611.2b)
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];S.active='p1';S.phase='main1';0`);
  const abil=u=>h.js(`compute(S).X.objs['${u}'].abilities.length`);
  async function run(label,early){
    reset();const s=await h.add('Prodigal Sorcerer','battlefield','p2');
    h.js(`openCheck(null,null,'ability','${s}',0);pick.sel={0:['P:p1']};render();doStack();0`);
    const ab=h.js(`S.stack[0]?.uid`);
    const tb=await h.add("Tishana's Tidebinder",'battlefield','p1');
    h.js(`emit({type:'etb',uid:'${tb}'},compute(S).X);pushPending();render();0`);
    for(let g=0;g<4&&h.js(`!!pick?.qs`);g++)h.js(`answer(pick.qs[pick.i].a[0][0])`);
    h.js(`const t=S.stack[S.stack.length-1];if(t.pend||S.pending.length){const p=S.pending[0];if(p){p.sel=['S:${ab}'];pushPending();}}else{t.units[0].targets=['S:${ab}'];t.targets=['S:${ab}'];}0`);
    if(early)h.js(`removePerm('${tb}','gy',compute(S).X);0`);
    h.js(`resolveTop();render();0`);
    h.log(label,'pile',h.js(`S.stack.length`),'PV p1',h.js(`P_('p1').life`),'capacités du Sorcier',abil(s));
    if(!early){h.js(`removePerm('${tb}','gy',compute(S).X);render();0`);h.log('  après le départ du Tidebinder',abil(s));}
  }
  await run('A',false);await run('B Tidebinder parti avant la résolution',true);
};
