// Capacités de loyauté qui produisent du mana : vraies activations (loyauté payée, une par tour, 606.3), plus des capacités de mana.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;pick=null;S.active='p1';S.phase='main1';S.ts={spells:{},cast:[]};S.pool={};S.mpool={};S.turn=(S.turn||1)+1;0`);
  const L=(d)=>h.js(`S.perms.find(p=>p.uid==='${d}').counters.loyalty`);
  const answers=()=>{for(let k=0;k<40&&h.js(`!!pick`);k++){const q=h.js(`pick.qs?pick.qs[pick.i]:null`);if(!q)break;const v=q.split?Array.from({length:q.total},()=>q.split[0]):q.opts?[(q.opts.find(o=>/Grizzly/.test(o[1]))||q.opts[0])[0]]:q.a[0][0];h.js(`answer(${JSON.stringify(v)})`);}};
  const act=(d,i,tg)=>{
    if(!h.js(`(()=>{openCheck(null,null,'ability','${d}',${i});if(!pick||(!pick.valid&&!${!!tg})){pick=null;return false}pick.sel=${JSON.stringify(tg?{'0':[tg]}:{})};render();doStack();return true})()`))return false;
    answers();h.js(`S.stack.length&&resolveTop();0`);answers();h.js(`pick=null;0`);return true;};
  const run=async(nm,add,tg,loy)=>{
    reset();
    const d=await h.add(nm,'battlefield','p1');
    for(const x of add||[])await h.add(x,'battlefield','p1');
    const i=h.js(`S.perms.find(p=>p.uid==='${d}').card.activations.findIndex(a=>a.actions&&a.actions.some(x=>x.do==='addMana'||x.do==='payToDo'))`);
    if(loy)h.js(`S.perms.find(p=>p.uid==='${d}').counters.loyalty=${loy};0`);
    const l0=L(d);const ok1=act(d,i,tg);const t=h.js(`poolText('p1')`);
    h.log(nm,'|',ok1?'activée':'REFUSÉE','|',l0,'->',L(d),'|',t||'(rien)');
    if(tg)return;const ok2=act(d,i);h.log('   2e activation ce tour :',ok2?'ACCEPTÉE':'refusée');
  };
  await run('Chandra, Torch of Defiance');
  await run('Koth of the Hammer',['Mountain','Mountain','Mountain']);
  await run('Chandra, Chill of Compliance');
  await run('Chandra, Novice Pyromancer');
  await run('Ugin, Eye of the Storms');
  await run('Sarkhan, Fireblood');
  await run('Xenagos, the Reveler',['Grizzly Bears','Grizzly Bears']);
  await run('Lukka, Bound to Ruin');
  await run('Chandra, Bold Pyromancer',[],'P:p2');h.log('   PV p2 :',h.js(`S.players.find(x=>x.id==='p2').life`));
  await run('The Aetherspark',[],null,12);
  await run('Thomil, the Destroyer',['Grizzly Bears']);
  await run('Chandra, Legacy of Fire',['Chandra, Torch of Defiance']);
  reset();const d=await h.add('Chandra, Torch of Defiance','battlefield','p1');h.js(`S.phase='combat';0`);
  h.log('hors phase principale :',act(d,1)?'ACCEPTÉE':'refusée');
};
