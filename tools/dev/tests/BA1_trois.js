// Lot BA1 : pioche optionnelle taxée (Academy Loremaster), protection contre les couleurs de la cible (Éowyn), Zurzoth.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.delayed=[];S.ts={};S.mpool={};S.combat=null;S.lkiP={};for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];p.life=40;}pick=null;toast='';S.active='p1';S.phase='main1';render();0`);
  const run=(ans)=>{h.js(`pushPending();0`);for(let g=0;g<20&&h.js(`S.stack.length`);g++){h.js(`resolveTop();0`);for(let i=0;i<10&&h.js(`!!pick&&pick.mode==='choice'`);i++){const q=h.js(`pick.qs[pick.i]`);h.log('  ?',q.q);h.js(`answer(${JSON.stringify(q.pickN?q.opts.slice(0,q.pickN).map(o=>o[0]):ans)})`);}h.js(`pushPending();0`);}};
  const lib=async p=>{for(let i=0;i<4;i++)await h.add('Forest','library',p);};
  const hand=p=>h.js(`Z('${p}','hand').length`);
  const tax=p=>h.js(`(()=>{render();return costDelta({kind:'cast',player:'${p}',card:{name:'x',cost:'{R}',types:['Instant'],colors:['R'],abilities:[]},way:-1,sel:{},xs:{}}).d;})()`);
  // Academy Loremaster
  for(const ans of ['y','n']){reset();await h.add('Academy Loremaster');await lib('p2');
    h.js(`S.active='p2';S.phase='draw';emit({type:'step',step:'draw',player:'p2'},compute(S).X);0`);run(ans);
    h.log(ans,'main p2 :',hand('p2'),'surcoût p2 :',tax('p2'),'p1 :',tax('p1'));}
  // Éowyn
  reset();await lib('p1');const giant=await h.add('Nicol Bolas, the Ravager','battlefield','p2');await h.add('Grizzly Bears','battlefield','p2');
  const leg=await h.add('Zurzoth, Chaos Rider');const bear=await h.add('Grizzly Bears');
  const eo=await h.add('Éowyn, Fearless Knight');
  h.js(`emit({type:'etb',uid:'${eo}'},compute(S).X);pushPending();0`);
  for(let i=0;i<5&&h.js(`!!pick`);i++){h.log('  cible ?',h.js(`pick.mode`));h.js(`pick.mode==='choice'?answer([pick.qs[pick.i].opts[0][0]]):(pick.sel={...pick.sel},0)`);break;}
  h.js(`const so=S.stack[S.stack.length-1];if(so&&!Object.keys(so.sel||{}).length){};0`);
  const prot=u=>h.js(`compute(S).X.objs['${u}'].abilities.filter(k=>/^Protection/.test(k.name||'')).map(k=>k.name).join(', ')||'aucune'`);
  run('y');
  h.log('exilé :',h.js(`Z('p2','exile').map(e=>e.card.name).join()`));
  h.log('Éowyn :',prot(eo));h.log('légende alliée :',prot(leg));h.log('ours :',prot(bear));
  // Zurzoth : pioches
  reset();await lib('p1');await lib('p2');const z=await h.add('Zurzoth, Chaos Rider');
  const tok=()=>h.js(`S.perms.filter(p=>p.card.token).map(p=>p.card.name+'/'+p.controller).join()||'aucun'`);
  h.js(`drawP('p2',1);0`);run('y');h.log('pendant le tour de p1 :',tok());
  h.js(`S.ts={};S.active='p2';drawP('p2',1);0`);run('y');h.log('tour de p2 :',tok());
  h.js(`S.ts={};S.active='p1';drawP('p2',2);0`);run('y');h.log('deux pioches, tour de p1 :',tok());
  // Zurzoth : attaque
  const atk=async(d)=>{reset();await lib('p1');await lib('p2');await h.add('Zurzoth, Chaos Rider');const dv=await h.add('Forge Devil');const b=await h.add('Grizzly Bears');const pw=await h.add('Jace Beleren','battlefield','p2');
    h.js(`const C=ensureCombat();S.phase='attack';const d=${JSON.stringify(d)};C.attackers['${dv}']=d[0]==='pw'?'W:${pw}':d[0];C.attackers['${b}']=d[1];emit({type:'attackersDeclared',player:'p1',attackers:['${dv}','${b}'],defs:{...C.attackers}},compute(S).X);0`);
    const n=h.js(`S.pending.length`);run('y');h.log(d.join('+'),'déclenchements :',n,'mains :',hand('p1'),hand('p2'),'cimetières :',h.js(`Z('p1','graveyard').length+' '+Z('p2','graveyard').length`));};
  await atk(['p2','p2']);await atk(['pw','p2']);
  await atk(['p2','pw']);
};
