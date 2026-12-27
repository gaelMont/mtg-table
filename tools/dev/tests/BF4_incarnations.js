// Vibrance, Emptiness, Deceit, Catharsis : « si {X}{X} a été dépensé » (601.2h, 603.4), chaque couleur séparément puis les deux
module.exports=async(W,h)=>{
  const run=async(nom,lands)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.choice=null;S.active='p1';S.phase='main1';for(const z of ['hand','graveyard','library'])for(const p of S.players)Z(p.id,z).length=0;P_('p1').life=40;P_('p2').life=40;0`);
    for(const l of lands)await h.add(l,'battlefield','p1');await h.add('Colossal Dreadmaw','battlefield','p2');
    await h.add('Grizzly Bears','graveyard','p1');await h.add('Sol Ring','hand','p2');await h.add('Forest','library','p1');
    const s=await h.add(nom,'hand','p1');
    h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${s}').card,'p1','cast',null,null,'${s}');render();doStack();resolveTop();render();for(const t of S.pending){if(t.ab.minTargets===0){const u=S.perms.find(p=>p.card.name==='Colossal Dreadmaw').uid;t.sel=[u];}}pushPending();render();0`);
    for(let i=0;i<14&&(h.js(`S.stack.length`)||h.js(`!!pick`));i++)h.js(`if(pick){const q=pick.qs&&pick.qs[pick.i];if(q&&q.opts){const o=q.opts.find(x=>/Dreadmaw|Sol Ring|Forest|Grizzly/.test(x[1]))||q.opts.find(x=>x[0]==='P:p2')||q.opts[0];answer([o[0]]);}else if(q&&q.a)answer(q.a[0][0]);else pick=null;}else resolveTop();render();if(!S.stack.length&&!pick){pushPending();render();}0`);
    h.log(nom,lands.join(','),'->',h.js(`(()=>{render();return 'vie '+P_('p1').life+'/'+P_('p2').life+' ; main p1 '+Z('p1','hand').map(e=>e.card.name).join(',')+' ; main p2 '+Z('p2','hand').length+' ; terrain/créatures '+S.perms.filter(p=>!p.card.types.includes('Land')).map(p=>{const o=R.X.objs[p.uid];return o.name+' '+o.p+'/'+o.t+' d'+p.damage+((p.counters['-1/-1'])?' -1x'+p.counters['-1/-1']:'')+((o.abilities||[]).some(a=>a.name==='Haste')?' hâte':'')}).join(' | ')})()`));
  };
  const L=(a,b,n)=>[...Array(n)].map((_,i)=>i<2?a:b);
  await run('Vibrance',L('Mountain','Mountain',5));
  await run('Vibrance',L('Forest','Forest',5));
  await run('Emptiness',L('Plains','Plains',6));
  await run('Emptiness',L('Swamp','Swamp',6));
  await run('Deceit',L('Island','Island',6));
  await run('Deceit',L('Swamp','Swamp',6));
  await run('Catharsis',L('Plains','Plains',6));
  await run('Catharsis',L('Mountain','Mountain',6));
  await run('Catharsis',['Plains','Plains','Mountain','Mountain','Plains','Plains']);
};
