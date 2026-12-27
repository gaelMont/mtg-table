// Winnowing (choix par joueur puis sacrifice simultané), Windshaper Planetar (508.7), Wildgrowth Archaic (convergence du sort lancé).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.combat=null;pick=null;S.players.forEach(p=>{for(const z of ['hand','graveyard','exile','library'])Z(p.id,z).length=0});S.active='p1';S.phase='main1';0`);
  const run=(pref)=>h.js(`(()=>{const ans=()=>{let n=0;while(pick&&n++<12){const q=pick.qs[pick.i];const L=q.opts||q.a;if(!L)return;const w=${JSON.stringify(pref||[])};const o=L.find(o=>w.includes(o[1]))||L[0];answer(q.a?o[0]:[o[0]]);}};for(let g=0;g<8&&(pick||S.pending.length||S.stack.length);g++){ans();if(S.pending.length)pushPending();else if(S.stack.length)resolveTop();ans();}return 0})()`);
  const names=()=>h.js(`S.perms.map(p=>p.controller+':'+p.card.name).sort().join(', ')`);
  reset();h.js(`if(!P_('p3'))S.players.push({id:'p3',name:'Carla',life:40,zones:{hand:[],library:[],graveyard:[],exile:[]}});0`);
  for(const [n,p] of [['Grizzly Bears','p1'],['Runeclaw Bear','p1'],['Serra Angel','p1'],['Llanowar Elves','p2'],['Grizzly Bears','p2'],['Elvish Mystic','p2'],['Serra Angel','p3'],['Woodland Changeling','p3'],['Grizzly Bears','p3']])await h.add(n,'battlefield',p);
  const w=await h.add('Winnowing','hand','p1');
  for(let i=0;i<6;i++)await h.add('Plains','battlefield','p1');
  h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${w}').card,'p1','cast',null,0,'${w}');render();doStack();0`);
  h.log('avant',names().replace(/, p1:Plains/g,''));run(['Grizzly Bears','Llanowar Elves','Serra Angel']);
  h.log('winnowing reste :',names().replace(/, p1:Plains/g,''));
  // Planeur
  const atk=async(phase)=>{reset();const a=await h.add('Grizzly Bears','battlefield','p1');h.js(`S.phase='${phase}';S.combat=ensureCombat();S.combat.attackers['${a}']='p2';0`);
    const u=await h.add('Windshaper Planetar','battlefield','p1');h.js(`emit({type:'etb',uid:'${u}'},compute(S).X);0`);return a;};
  let a=await atk('attack');h.log('planétar en déclaration : déclenchements',h.js(`S.pending.length`));
  run([h.js(`pname('p3')`)]);h.log('attaque maintenant',h.js(`S.combat.attackers['${a}']`));
  a=await atk('attack');run(['Ne pas changer',h.js(`pname('p2')`)]);h.log('sans changer',h.js(`S.combat.attackers['${a}']`));
  await atk('block');h.log('en blocage : déclenchements',h.js(`S.pending.length`));
  // Archaïque
  for(const n of [1,2]){reset();for(let i=0;i<n;i++)await h.jsa(`addPerm(await dbCard('Wildgrowth Archaic'),'p1',{colorsSpent:['G']});return 0`);
    const b=await h.add('Grizzly Bears','hand','p1');await h.add('Forest','battlefield','p1');await h.add('Island','battlefield','p1');
    h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${b}').card,'p1','cast',null,0,'${b}');render();doStack();0`);
    run();h.log('archaïques',n,': ours +1/+1 =',h.js(`(S.perms.find(p=>p.card.name==='Grizzly Bears')?.counters||{})['+1/+1']||0`));}
};
