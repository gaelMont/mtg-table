// O-Naginata (701.3b, 704.5n), Nacatl War-Pride (509.1c), Nahiri's Lithoforming, Neera, Wild Mage.
module.exports=async(W,h)=>{
  const clr=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.delayed=[];S.combat=null;S.loop=null;S.ts={};pick=null;S.active='p1';S.phase='main1';['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p,z).length=0});0`);
  const run=(yes)=>h.js(`(()=>{let g=0;const ans=()=>{let n=0;while(pick&&n++<9){const q=pick.qs[pick.i];answer(q.pickN?q.opts.slice(0,q.pickN).map(o=>o[0]):'${yes}');}};pushPending();ans();while(S.stack.length&&!S.loop&&g++<6){resolveTop();ans();pushPending();ans();}})();0`);
  // O-Naginata
  clr();
  const eq=await h.add('O-Naginata','battlefield','p1'),bear=await h.add('Grizzly Bears','battlefield','p1'),gi=await h.add('Hill Giant','battlefield','p1');
  const equip=t=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${eq}');const e=p.card.activations[0];S.stack.push({uid:'so'+(S.nextId++),kind:'ability',name:p.card.name,text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:['${t}'],targets2:[]}],params:{},forced:false,thisAb:e});resolveTop();sbas(compute(S).X);})();0`);
  const on=()=>{const a=h.js(`S.perms.find(x=>x.uid==='${eq}').attachedTo||null`);return a===gi?'géant':a===bear?'ours':'rien';};
  equip(bear);h.log('équiper 2/2 :',on());equip(gi);h.log('équiper 3/3 :',on(),h.js(`compute(S).X.objs['${gi}'].p`));
  const sbaTxt=()=>h.js(`sbas(compute(S).X).filter(s=>s.uid==='${eq}').map(s=>s.rule).join()`);
  h.log('AÉ à 6 :',sbaTxt()||'aucune');
  h.js(`S.perms.find(x=>x.uid==='${gi}').counters['-1/-1']=1;0`);h.log('AÉ force 5 (base 2) :',sbaTxt()||'aucune');h.js(`S.perms.find(x=>x.uid==='${gi}').counters['-1/-1']=4;0`);h.log('AÉ force 2 :',sbaTxt());
  // Nacatl War-Pride
  clr();
  const n=await h.add('Nacatl War-Pride','battlefield','p1');const b1=await h.add('Grizzly Bears','battlefield','p2'),b2=await h.add('Hill Giant','battlefield','p2');
  h.js(`for(const p of S.perms)p.sick=false;S.phase='attack';atkSel={'${n}':'p2'};declareAttackers(true);0`);run('yes');
  h.log('jetons :',h.js(`S.perms.filter(p=>p.card.name==='Nacatl War-Pride'&&p.uid!=='${n}').map(p=>(p.tapped?'engagé':'dégagé')+'/'+(S.combat.attackers[p.uid]||'-')).join(' ')`));
  const iss=sel=>h.js(`S.phase='block';blkSel=${JSON.stringify(sel)};blockIssues(compute(S).X).filter(t=>/exactement/.test(t)).length`);
  const toks=h.js(`S.perms.filter(p=>p.card.name==='Nacatl War-Pride'&&p.uid!=='${n}').map(p=>p.uid)`);
  h.log('aucun bloc :',iss({}),'; deux sur un :',iss({[b1]:n,[b2]:n}),'; un sur deux Nacatl :',iss({[b1]:n,[b2]:toks[0]}),'; un seul bloc, l autre libre :',iss({[b1]:n}));
  h.js(`S.perms=S.perms.filter(p=>p.uid!=='${b2}');0`);h.log('un seul défenseur, il bloque :',iss({[b1]:n}));
  h.js(`S.phase='end';blkSel={};0`);h.js(`(()=>{for(const d of S.delayed.slice())if(d.step==='end'){S.stack.push({uid:'so'+(S.nextId++),kind:'ability',name:d.name,controller:d.controller,src:d.src,units:[{...unitOf({actions:d.actions,parts:[]},''),targets:[],targets2:[]}],params:{},remembered:d.remembered});resolveTop();}})();0`);
  h.log('après étape de fin :',h.js(`S.perms.filter(p=>p.card.name==='Nacatl War-Pride').length`),'Nacatl');
  // Nahiri's Lithoforming
  clr();
  for(let i=0;i<3;i++)await h.add('Mountain','battlefield','p1');
  for(let i=0;i<4;i++)await h.add('Forest','library','p1');
  await h.jsa(`const c=clone(await dbCard("Nahiri's Lithoforming"));S.stack=[{uid:'s1',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',units:[{...unitOf(c.spell,''),targets:[],targets2:[]}],params:{X:2}}];return 0`);run('yes');
  h.log('terrains',h.js(`S.perms.length`),'; main',h.js(`Z('p1','hand').length`),'; en plus',h.js(`playerRule('lands','p1')`));
  const f=await h.add('Forest','battlefield','p1');h.js(`etbTappedRep(S.perms.find(p=>p.uid==='${f}'),compute(S).X);0`);h.log('nouveau terrain engagé :',h.js(`!!S.perms.find(p=>p.uid==='${f}').tapped`));
  // Neera
  for(const mode of ['refus','lancement']){
    clr();await h.add('Neera, Wild Mage','battlefield','p1');
    for(const c of ['Forest','Lightning Bolt','Island'])await h.add(c,'library','p1');
    const cast=()=>h.jsa(`const c=clone(await dbCard('Grizzly Bears'));S.stack=[{uid:'s'+(S.nextId),kind:'spell',name:c.name,card:c,controller:'p1',owner:'p1',units:[],params:{}}];emit({type:'cast',player:'p1',card:c,stackUid:'s'+(S.nextId++)},compute(S).X);return 0`);
    await cast();run('yes');
    const lib=()=>h.js(`Z('p1','library').map(e=>e.card.name).join(', ')`);
    h.log(mode,': pile',h.js(`S.stack.length`),'; lançables',h.js(`(S.loop?.castable||[]).map(id=>locate(id).e.card.name+' ('+locate(id).z+')').join()`));
    if(mode==='refus'){h.log('biblio :',lib().split(', ').sort().join(', '));h.js(`loopEnd('test');0`);const L=lib().split(', ');h.log('après refus :',L.slice(0,2).join(', '),'| dessous',L.slice(2).sort().join(', '));await cast();h.log('2e sort du tour, déclencheurs :',h.js(`S.pending.length`));}
    else{h.js(`(()=>{const id=S.loop.castable[0];openCheck(locate(id).e.card,'p1','cast',null,null,id);pick.sel={'0':['P:p2']};render();doStack();})();0`);h.log('pile après lancement :',h.js(`S.stack.map(x=>x.name).join(', ')`),'; en attente',h.js(`S.pending.length`));h.js(`if(S.loop)loopEnd('fini');0`);h.log('fin : pile',h.js(`S.stack.map(x=>x.name).join(', ')`),'; biblio',h.js(`Z('p1','library').length`),'; loop',h.js(`!!S.loop`));}
  }
};
