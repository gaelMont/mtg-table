// Andúril (jetons attaquants si créature légendaire), Amareth (type de carte partagé), Allure of the Unknown (un adversaire exile et peut lancer).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.delayed=[];S.combat=null;S.loop=null;pick=null;S.players.forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p.id,z).length=0});S.active='p1';S.phase='main1';0`);
  const flush=async(ans)=>{for(let i=0;i<20;i++){await h.sleep(20);const q=h.js(`pick&&pick.qs?JSON.stringify({q:pick.qs[pick.i].q,o:pick.qs[pick.i].opts||pick.qs[pick.i].a||[],n:pick.qs[pick.i].pickN||0}):''`);if(q){const Q=JSON.parse(q);h.log('  Q:',Q.q.slice(0,90),'|',Q.o.map(o=>o[1]).join(', ').slice(0,90));return Q;}if(!h.js('S.stack.length||S.pending.length'))return null;h.js('if(S.pending.length)pushPending();else resolveTop();render();0');}return null;};
  const run=async(rep)=>{for(let i=0;i<8;i++){const Q=await flush();if(!Q)return;let v=rep?rep(Q):Q.o[Q.o.length-1][0];if(Q.n&&!Array.isArray(v))v=[v];h.js(`answer(${JSON.stringify(v)});render();0`);}};
  for(const [cr,ctl] of [['Grizzly Bears','p1'],['Isamaru, Hound of Konda','p1'],['Isamaru, Hound of Konda','p2']]){
    reset();const e=await h.add('Andúril, Flame of the West','battlefield','p1');const c=await h.add(cr,'battlefield',ctl);
    h.js(`S.perms.find(x=>x.uid==='${e}').attachedTo='${c}';S.active='${ctl}';S.phase='attack';S.combat={attackers:{'${c}':'${ctl==='p1'?'p2':'p1'}'},blockers:{}};emit({type:'attacks',uid:'${c}',defender:'${ctl==='p1'?'p2':'p1'}',player:'${ctl}'},compute(S).X);render();0`);
    await run();
    h.log(cr,ctl,':',h.js(`JSON.stringify(S.perms.filter(p=>p.card.token).map(p=>[p.tapped?'engagé':'dégagé',S.combat.attackers[p.uid]||'-']))`),'pile',h.js('S.stack.length+S.pending.length'));
  }
  const names=(z,p)=>h.js(`Z('${p}','${z}').map(e=>e.card.name).join(', ')`)||'rien';
  for(const [ent,top,yes] of [['Grizzly Bears','Llanowar Elves',true],['Grizzly Bears','Llanowar Elves',false],['Grizzly Bears','Forest',true],['Sol Ring','Ornithopter',true]]){
    reset();await h.add('Amareth, the Lustrous','battlefield','p1');await h.add(top,'library','p1');const c=await h.add(ent,'battlefield','p1');
    h.js(`emit({type:'etb',uid:'${c}',player:'p1'},compute(S).X);render();0`);h.log('Amareth',ent,'/',top,yes?'oui':'non');
    await run(()=>yes?['yes']:['no']);h.log('  main :',names('hand','p1'),'; dessus :',names('library','p1'));
  }
  for(const lib of [['Forest','Lightning Bolt','Island','Grizzly Bears','Swamp','Plains','Mountain'],['Forest','Island','Swamp','Plains','Mountain','Forest']]){
    reset();for(const n of lib)await h.add(n,'library','p1');
    const al=await h.add('Allure of the Unknown','hand','p1');h.js(`openCheck(locate('${al}').e.card,'p1','cast',null,null,'${al}');doStack();0`);
    h.log('Allure');
    for(let i=0;i<8;i++){const q=h.js(`pick&&pick.qs?JSON.stringify({q:pick.qs[pick.i].q,o:pick.qs[pick.i].opts||pick.qs[pick.i].a||[],n:pick.qs[pick.i].pickN||0}):''`);if(q){const Q=JSON.parse(q);h.log('  Q:',Q.q.slice(0,90),'|',Q.o.map(o=>o[1]).join(', '));h.js(`answer(${JSON.stringify(Q.n?[Q.o[0][0]]:Q.o[0][0])});render();0`);}else if(h.js('S.stack.length&&!S.loop'))h.js('resolveTop();render();0');await h.sleep(30);}
    h.log('  loop',h.js(`S.loop?[S.loop.pid,S.loop.castFree,S.loop.castable.map(id=>locate(id).e.card.name)].join(' '):'aucune'`));
    h.log('  main p1 :',names('hand','p1'),'; exil p1 :',names('exile','p1'));
    const id=h.js(`S.loop?.castable?.[0]||''`);if(id)h.log('  lanceur :',h.js(`zCaster(locate('${id}'))`),'permission',h.js(`JSON.stringify(permission(locate('${id}').e.card,'${id}','exile',S.loop.pid))`));
    if(id){h.js(`openCheck(locate('${id}').e.card,zCaster(locate('${id}')),'cast',null,null,'${id}');doStack();0`);await run();h.log('  lancée par p2 :',h.js(`S.perms.filter(p=>p.card.name==='Grizzly Bears').map(p=>compute(S).X.objs[p.uid].controller+'/'+p.owner).join()`));}
  }
  // jetons : défenseur choisi séparément (planeswalker), et permanent parti avant la résolution d'Amareth
  reset();{const e=await h.add('Andúril, Flame of the West','battlefield','p1');const c=await h.add('Isamaru, Hound of Konda','battlefield','p1');await h.add('Jace Beleren','battlefield','p2');
  h.js(`S.perms.find(x=>x.uid==='${e}').attachedTo='${c}';S.phase='attack';S.combat={attackers:{'${c}':'p2'},blockers:{}};emit({type:'attacks',uid:'${c}',defender:'p2',player:'p1'},compute(S).X);render();0`);
  let n=0;await run(Q=>Q.o[n++%Q.o.length][0]);h.log('défenseurs :',h.js(`S.perms.filter(p=>p.card.token).map(p=>String(S.combat.attackers[p.uid]).startsWith('W:')?'Jace':S.combat.attackers[p.uid]).join()`));}
  reset();await h.add('Amareth, the Lustrous','battlefield','p1');await h.add('Llanowar Elves','library','p1');{const c=await h.add('Grizzly Bears','battlefield','p1');
  h.js(`emit({type:'etb',uid:'${c}',player:'p1'},compute(S).X);removePerm('${c}','gy',compute(S).X);render();0`);await run(()=>'yes');h.log('parti avant résolution, main :',names('hand','p1'));}
};
