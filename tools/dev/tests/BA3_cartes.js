// Zimone's Hypothesis (parité de la force), Zimone and Dina (répétition à 8 terrains), Zidane (un adversaire acquiert le contrôle : Trésor).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.delayed=[];S.combat=null;S.loop=null;pick=null;S.players.forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p.id,z).length=0});S.active='p1';S.phase='main1';0`);
  const perms=()=>h.js(`S.perms.map(p=>compute(S).X.objs[p.uid].controller+':'+p.card.name+(p.tapped?' (engagé)':'')+(p.counters['+1/+1']?' +1':'')).join(', ')`);
  const hand=p=>h.js(`Z('${p}','hand').map(e=>e.card.name).join(', ')`)||'rien';
  const run=async(pickf)=>{for(let i=0;i<20;i++){await h.sleep(20);const q=h.js(`pick&&pick.mode==='choice'?JSON.stringify({k:pick.qs[pick.i].key,o:pick.qs[pick.i].opts||pick.qs[pick.i].a||[],n:pick.qs[pick.i].pickN||0}):''`);
    if(q){const Q=JSON.parse(q);let v=pickf(Q);if(Q.n&&!Array.isArray(v))v=[v];h.js(`answer(${JSON.stringify(v)});render();0`);continue;}
    if(h.js('S.pending.length')){h.js('pushPending();render();0');continue;}if(h.js('S.stack.length')){h.js('resolveTop();render();0');continue;}return;}};
  const id=(Q,n)=>(Q.o.find(o=>o[1]===n)||[])[0];
  const cast=async(n,pickf)=>{const e=await h.add(n,'hand','p1');h.js(`openCheck(locate('${e}').e.card,'p1','cast',null,null,'${e}');render();doStack();0`);await run(pickf);};
  for(const [par,who] of [['even','Llanowar Elves'],['odd','Llanowar Elves'],['even',null]]){
    reset();await h.add('Grizzly Bears','battlefield','p1');await h.add('Llanowar Elves','battlefield','p2');await h.add('Ornithopter','battlefield','p2');
    await cast("Zimone's Hypothesis",Q=>Q.k.startsWith('po:')?(who?[id(Q,who)]:[]):Q.k.startsWith('cp:')?par:Q.o[0][0]);
    h.log('Hypothesis',par,who||'sans marqueur','| reste :',perms()||'rien','| mains :',hand('p1'),'/',hand('p2'));
  }
  for(const lands of [6,7]){
    reset();const z=await h.add('Zimone and Dina','battlefield','p1');await h.add('Grizzly Bears','battlefield','p1');for(let i=0;i<lands;i++)await h.add('Forest','battlefield','p1');
    for(const n of ['Island','Swamp','Opt','Plains'])await h.add(n,'library','p1');await h.add('Mountain','hand','p1');
    h.js(`S.perms.forEach(p=>p.sick=false);openCheck(null,null,'ability','${z}',0);render();doStack();0`);
    await run(Q=>Q.o[0][0]);
    h.log('Zimone and Dina, terrains',lands,'| biblio restante :',h.js(`Z('p1','library').length`),'| terrains :',h.js(`S.perms.filter(p=>p.card.types.includes('Land')).length`),'| main :',hand('p1'),'| vies',h.js(`S.players.map(p=>p.life).join('/')`));
  }
  reset();const b=await h.add('Grizzly Bears','battlefield','p2');h.js(`S.perms[0].tapped=true;0`);
  await h.add('Zidane, Tantalus Thief','battlefield','p1');const z=h.js(`S.perms[1].uid`);h.js(`emit({type:'etb',uid:'${z}',player:'p1'},compute(S).X);render();0`);await run(Q=>Q.o[0][0]);
  h.log('Zidane arrivé :',perms(),'| mots-clés :',h.js(`compute(S).X.objs['${b}'].abilities.map(a=>a.name).filter(Boolean).join()`));
  h.js(`S.phase='end';nextStep(true);render();0`);await run(Q=>Q.o[0][0]);
  h.log('Après nettoyage (phase',h.js('S.phase')+') :',perms());
  reset();await h.add('Zidane, Tantalus Thief','battlefield','p1');await h.add('Grizzly Bears','battlefield','p1');await h.add('Ornithopter','battlefield','p1');
  h.js(`S.effects.push({uid:'eT',name:'test',label:'vol',ts:S.nextTs++,parts:[{layer:'2',op:'setController',who:'p2'}],locked:S.perms.map(p=>p.uid),controller:'p2',duration:'perm'});render();0`);await run(Q=>Q.o[0][0]);
  h.log('Tout volé, Zidane compris :',perms());
};
