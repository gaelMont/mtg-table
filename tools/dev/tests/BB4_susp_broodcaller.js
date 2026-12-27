// Suspension : lancement pendant la résolution du déclencheur (702.62a) ; Broodcaller Scourge : seules les blessures des Dragons comptent.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.loop=null;S.ts={lifeGained:{},attackedBy:{}};pick=null;S.active='p1';S.phase='upkeep';for(const p of ['p1','p2']){for(const z of ['hand','library','graveyard','exile'])Z(p,z).length=0}0`);
  for(const oui of [true,false]){await reset();const id=await h.add('Errant Ephemeron','exile','p1');
    h.js(`{const e=locate('${id}').e;e.time=1;e.suspended=true;S.pending.push({uid:'t'+(S.nextId++),srcUid:null,srcName:'suspension',controller:'p1',ab:{kind:'triggered',text:'suspension',do:[{do:'suspendTick',id:'${id}'}]},ev:{},src:{controller:'p1',colors:[],types:[],name:'x',uid:null,kws:[]},sel:[]});pushPending();resolveTop();}0`);
    h.log(oui?'lancée':'refusée',': déclenchement',h.js(`S.pending.length+S.stack.length`),'bouton différé',h.js(`String(!!locate('${id}').e.suspendReady)`));
    h.js(`if(S.pending.length)pushPending();resolveTop();0`);h.log(' processus de lancement',h.js(`S.loop?S.loop.src+' gratuit '+S.loop.castFree:'aucun'`));
    if(oui){h.js(`openCheck(locate('${id}').e.card,'p1','cast',null,null,'${id}');render();doStack();0`);h.js(`resolveTop();render();0`);
      h.log(' sur le champ de bataille',h.js(`S.perms.map(p=>p.card.name).join(',')`),'célérité',h.js(`String((compute(S).X.objs[S.perms[0]?.uid]?.abilities||[]).some(a=>a.name==='Haste'))`));}
    else h.log(' reste en exil',h.js(`Z('p1','exile').length`),'marqueurs',h.js(`Z('p1','exile')[0].time||0`));}
  await reset();h.js(`S.phase='combat';0`);const br=await h.add('Broodcaller Scourge','battlefield','p1');const bear=await h.add('Grizzly Bears','battlefield','p1');
  h.js(`(()=>{const X=compute(S).X;dmgBatch={};for(const u of ['${br}','${bear}'])dealDmg(X.objs[u],'P:p2',X.objs[u].p,true,X);flushBatch(X);})();0`);
  h.log('Broodcaller (5 Dragon + 2 ours) : valeur',h.js(`S.pending.find(t=>t.srcUid==='${br}')?.ev?.n`));
};
