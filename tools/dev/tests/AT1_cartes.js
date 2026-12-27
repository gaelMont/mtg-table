// Campfire (903), Call of the Ring (701.54d), Calamity, Galloping Inferno (702.171c, 707.2).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.emblems=[];S.loop=null;pick=null;S.ts=null;S.active='p1';S.phase='main1';for(const p of S.players){p.life=40;p.ringLevel=0;p.ringBearer=null;for(const z of ['library','hand','graveyard','exile','command'])Z(p.id,z).length=0;}0`);
  const run=async(ans)=>{for(let i=0;i<12;i++){if(h.js(`!!(pick&&pick.qs)`)){const q=h.js(`pick.qs[pick.i].q`);h.log(' question :',q.slice(0,90));h.js(`const q=pick.qs[pick.i];answer((${ans})(q));0`);}else if(h.js(`S.pending.length>0`))h.js(`pushPending();0`);else if(h.js(`S.stack.length>0`))h.js(`resolveTop();0`);else break;}};
  const names=z=>h.js(`Z('p1','${z}').map(e=>e.card.name).sort().join(',')||'-'`);
  const def=`q=>q.pickN?q.opts.slice(0,q.pickN).map(o=>o[0]):(q.a?q.a[0][0]:q.opts[0][0])`;

  // Campfire
  reset();const cf=await h.add('Campfire');
  for(const [n,z] of [['Grizzly Bears','command'],['Hill Giant','graveyard'],['Savannah Lions','graveyard']]){const id=await h.add(n,z);if(n!=='Savannah Lions')h.js(`locate('${id}').e.card.isCommander=true;0`);}
  await h.add('Forest','library');
  h.js(`const c=S.perms.find(p=>p.uid==='${cf}');const act=c.card.activations[1];removePerm('${cf}','exile',compute(S).X);runActions(act.actions,{controller:'p1',srcUid:'${cf}',name:'Campfire',params:{}},compute(S).X,[],{},'k');0`);
  h.log('Campfire main',names('hand'),'| bibli',names('library'),'| cim',names('graveyard'),'| cmd',names('command'));

  // Call of the Ring : deux tentations sur la même créature, puis aucune créature
  reset();await h.add('Call of the Ring');await h.add('Grizzly Bears');for(let i=0;i<4;i++)await h.add('Forest','library');
  for(const t of ['1re','2e (même porteur)']){h.js(`emit({type:'step',step:'upkeep',player:'p1'});0`);await run(def);h.log(t,'main',h.js(`Z('p1','hand').length`),'PV',h.js(`P_('p1').life`));}
  reset();await h.add('Call of the Ring');await h.add('Forest','library');
  h.js(`emit({type:'step',step:'upkeep',player:'p1'});0`);await run(def);h.log('sans créature main',h.js(`Z('p1','hand').length`),'PV',h.js(`P_('p1').life`));

  // Calamity : seuls les non-légendaires qui l'ont sellée ; même créature deux fois
  reset();const c=await h.add('Calamity, Galloping Inferno');const b=await h.add('Grizzly Bears');const g=await h.add('Hill Giant');await h.add('Savannah Lions');const r=await h.add('Risona, Asari Commander');
  h.js(`S.phase='combat';payXCosts({player:'p1',srcUid:'${c}',xs:[['${b}','${g}','${r}']],act:{extra:[{kind:'crew',n:1,saddle:1}]},card:{},kind:'act'},compute(S).X);S.perms.find(p=>p.uid==='${c}').saddledTurn=S.turn;S.phase='attack';S.combat={attackers:{'${c}':'P:p2'},blockers:{}};emit({type:'attacks',uid:'${c}',defender:'P:p2'});0`);
  await run(`q=>{if(q.pickN){h_=q.opts.map(o=>o[1]).join(', ');logm('OPTS '+h_);return [q.opts.find(o=>o[1]==='Grizzly Bears')?.[0]||q.opts[0][0]];}return q.a?q.a[0][0]:q.opts[0][0];}`);
  h.log('proposés :',h.js(`typeof h_==='string'?h_:'-'`));
  const tk=()=>h.js(`S.perms.filter(p=>p.card.token).map(p=>p.card.name+(p.tapped?' engagé':'')+(S.combat?.attackers?.[p.uid]?' attaque':'')).join(', ')||'-'`);
  h.log('jetons :',tk());
  h.js(`S.combat=null;S.phase='end';fireDelayed('end');0`);await run(def);
  h.log('après étape de fin :',tk());
};
