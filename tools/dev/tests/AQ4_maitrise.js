// Maîtrise des sorts : 0 ou 2 éphémères/rituels au cimetière (conditions lues dans la zone « graveyard »).
module.exports=async(W,h)=>{
  const P=u=>`S.perms.find(p=>p.uid==='${u}')`;
  const run=async(name,n,prep,etat,x)=>{
    h.js(`S.loop=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.mpool={};pick=null;S.active='p1';S.phase='main1';for(const p of S.players){p.life=20;p.pool&&Object.keys(p.pool).forEach(k=>p.pool[k]=0);for(const z of ['graveyard','hand','library','exile'])Z(p.id,z).length=0;}0`);
    for(const s of ['Shock','Divination'].slice(0,n))await h.add(s,'graveyard');
    for(let i=0;i<4;i++){await h.add('Forest','library');await h.add('Forest','library','p2');}
    const sel=await prep();const c=await h.add(name,'hand');
    h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${c}').card,'p1','cast',null,null,'${c}');${sel?`pick.sel=${JSON.stringify(sel)};`:''}pick.autopay=false;${x?`pick.x=${x};`:''}render();doStack();0`);
    const vus=[];
    for(let i=0;i<12&&h.js(`!!(S.stack.length||S.pending.length||pick)`);i++){
      if(h.js(`!!pick&&!!pick.qs`)){const q=h.js(`pick.qs[pick.i]`);vus.push(q.key.split(':')[0]);const r=q.key.startsWith('pay')||q.key.startsWith('unless')?'no':q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):q.a[0][0];h.js(`answer(${JSON.stringify(r)});0`);}
      else if(h.js(`!!pick`))h.js(`doStack();0`);else if(h.js(`S.pending.length`))h.js(`pushPending();0`);else h.js(`resolveTop();0`);}
    h.log(name,n,'|',h.js(etat()),vus.join(),h.js(`Z('p2','graveyard').map(e=>e.card.name).join()`));
  };
  for(const n of [0,2]){
    let a,b,sp;
    await run("Gideon's Phalanx",n,async()=>null,()=>`S.perms.length+' jetons, indestructibles '+S.perms.filter(p=>compute(S).X.objs[p.uid].abilities.some(k=>k.name==='Indestructible')).length`);
    await run('Dark Petition',n,async()=>null,()=>`'mana noir '+(JSON.stringify(S.mpool?.p1||{}))`);
    await run('Calculated Dismissal',n,async()=>{const o=await h.add('Opt','hand','p2');h.js(`openCheck(Z('p2','hand')[0].card,'p2','cast',null,null,'${o}');pick.autopay=false;render();doStack();0`);const u=h.js(`Object.keys(compute(S).X.objs).length&&(S.stack[0].uid||S.stack[0].id)`);return{'0':[u]};},()=>`'pile '+S.stack.length+', bibliothèque '+Z('p1','library').length`);
    await run('Send to Sleep',n,async()=>{a=await h.add('Grizzly Bears','battlefield','p2');return{'0':[a]};},()=>`'engagée '+!!${P(a)}.tapped+', reste engagée '+(S.active='p2',enterStep('untap'),!!${P(a)}.tapped)`);
    await run('Ravaging Blaze',n,async()=>{a=await h.add('Colossal Dreadmaw','battlefield','p2');return{'0':[a]};},()=>`'blessures '+(${P(a)}?.damage||0)+', vie p2 '+S.players[1].life`,3);
    await run("Animist's Awakening",n,async()=>null,()=>`'terrains '+S.perms.length+', engagés '+S.perms.filter(p=>p.tapped).length`,2);
    await run("Kytheon's Tactics",n,async()=>{a=await h.add('Grizzly Bears');return null;},()=>`(o=>o.p+'/'+o.t+' vigilance '+o.abilities.some(k=>k.name==='Vigilance'))(compute(S).X.objs['${a}'])`);
    await run('Unholy Hunger',n,async()=>{a=await h.add('Grizzly Bears','battlefield','p2');return{'0':[a]};},()=>`'détruite '+!${P(a)}+', vie p1 '+S.players[0].life`);
  }
};
