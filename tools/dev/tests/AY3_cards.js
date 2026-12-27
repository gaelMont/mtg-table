// Anointed Peacekeeper (regard de main, taxe {2}), Anhelo (victimes 2 sur le premier éphémère/rituel), Angel of Suffering (prévention et meule).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];pick=null;S.ts={};S.active='p1';S.phase='main1';S.players.forEach(p=>{Z(p.id,'graveyard').length=0;Z(p.id,'hand').length=0;Z(p.id,'library').length=0;});render();0`);
  const ans=v=>h.js(`answer(${JSON.stringify(v)});0`);
  // Peacekeeper
  reset();
  await h.add('Lightning Bolt','hand','p2');
  const pk=await h.add('Anointed Peacekeeper','battlefield','p1');
  h.js(`enterWithChoices(S.perms.find(p=>p.uid==='${pk}'),compute(S).X);render();0`);
  h.log(h.js(`pick.qs[0].q`).slice(0,60));ans('p2');
  h.log(h.js(`pick.qs[0].q`).includes('Lightning Bolt')?'main vue':'main non vue');ans('Lightning Bolt');
  h.log('nom',h.js(`S.perms.find(p=>p.uid==='${pk}').params.chosenName`));
  const cost=(pid,id,mode,i)=>h.js(`(()=>{const l=locate('${id}');openCheck(l.e.card,'${pid}','${mode}',null,${i},'${id}');const c=costOf(pick);pick=null;return c})()`);
  const b=await h.add('Lightning Bolt','hand','p2'),b1=await h.add('Lightning Bolt','hand','p1');
  h.log('Bolt adverse',cost('p2',b,'cast','null'),'| le mien',cost('p1',b1,'cast','null'));
  const ab=(n,pid,i)=>h.js(`(()=>{const p=S.perms.find(x=>x.card.name===${JSON.stringify('$N')});return 0})()`.replace('$N',n));
  const act=(uid,pid,i)=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${uid}');const o=compute(S).X.objs['${uid}'];const a=(o.abilities||[]).filter(a=>a.kind==='activated')[${i}];openCheck(p.card,'${pid}','ability','${uid}',(o.abilities||[]).indexOf(a));const r=costOf(pick)+' / '+(pick.act&&pick.act.label||'').slice(0,30);pick=null;return r})()`);
  const setName=n=>h.js(`S.perms.find(p=>p.uid==='${pk}').params.chosenName=${JSON.stringify(n)};render();0`);
  const sp=await h.add('Prodigal Sorcerer','battlefield','p2');setName('Prodigal Sorcerer');
  h.log('capacité {T}',h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${sp}');const a=p.card.abilities.find(a=>a.kind==='activated');return costDelta({player:'p2',kind:'ability',card:p.card,act:a,srcUid:'${sp}'}).d+' '+costOf({player:'p2',kind:'ability',card:p.card,act:a,srcUid:'${sp}',optSel:[],sel:{}})})()`));
  const st=await h.add('Street Wraith','hand','p2');setName('Street Wraith');
  h.log('recyclage depuis la main',h.js(`(()=>{const c=locate('${st}').e.card;const a=c.zoneActs[0];return costOf({player:'p2',kind:'zact',card:c,act:a,from:'${st}',fromZone:'hand',optSel:[],sel:{}})})()`));
  h.log('capacité de mana épargnée',h.js(`(()=>{const c={name:'Street Wraith',types:['Artifact'],abilities:[]};return costDelta({player:'p2',kind:'ability',card:c,act:{manaAb:1},srcUid:null}).d})()`));
  // Anhelo
  reset();
  const an=await h.add('Anhelo, the Painter','battlefield','p1');await h.add('Grizzly Bears','battlefield','p1');
  for(let i=0;i<6;i++)await h.add('Swamp','library','p1');
  const s1=await h.add('Lightning Bolt','hand','p1'),s2=await h.add('Lightning Bolt','hand','p1'),cr=await h.add('Grizzly Bears','hand','p1');
  const opts=id=>h.js(`(()=>{const l=locate('${id}');openCheck(l.e.card,'p1','cast',null,null,'${id}');const r=optCostsOf(pick).map(o=>o.k).join(',')||'aucun';pick=null;return r})()`);
  h.log('éphémère',opts(s1),'| créature',opts(cr));
  h.js(`openCheck(locate('${s1}').e.card,'p1','cast',null,null,'${s1}');pick.sel={'0':['P:p2']};pick.optSel=[0];pick.force=true;render();doStack();0`);
  for(let g=0;g<6&&h.js(`!!pick`);g++){const q=h.js(`pick.qs[pick.i]`);ans(q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):'yes');}
  h.log('pile',h.js(`S.stack.map(x=>x.name).join(' + ')`),'| Bears restants',h.js(`S.perms.filter(p=>p.card.name==='Grizzly Bears').length`));
  h.log('deuxième éphémère',opts(s2));
  // Angel of Suffering
  reset();
  await h.add('Angel of Suffering','battlefield','p1');const g=await h.add('Grizzly Bears','battlefield','p2');
  for(let i=0;i<9;i++){await h.add('Swamp','library','p1');await h.add('Swamp','library','p2');}
  const stt=()=>h.js(`['p1','p2'].map(p=>p+' pv '+P_(p).life+' cim '+Z(p,'graveyard').length).join(' | ')`);
  const hit=(t,n)=>h.js(`(()=>{const X=compute(S).X;dealDmg(X.objs['${g}'],'${t}',${n},false,X);return 0})()`);
  h.log('avant',stt());hit('P:p1',3);h.log('3 sur moi',stt());hit('P:p2',2);h.log('2 sur adversaire',stt());
  hit('P:p1',4);h.log('4 sur moi, 3 cartes',stt());
  h.js(`S._noPrevNow=1;0`);for(let i=0;i<3;i++)await h.add('Swamp','library','p1');hit('P:p1',1);h.log('non prévenable',stt());h.js(`S._noPrevNow=0;0`);
};
const _base=module.exports;module.exports=async(W,h)=>{await _base(W,h);
  // Anhelo : la créature sacrifiée est Anhelo lui-même (force portée à 3)
  h.js(`S.perms=[];S.stack=[];pick=null;S.ts={};Z('p1','hand').length=0;render();0`);
  const an=await h.add('Anhelo, the Painter','battlefield','p1');h.js(`S.perms[0].counters['+1/+1']=2;render();0`);
  const s=await h.add('Lightning Bolt','hand','p1');
  h.js(`openCheck(locate('${s}').e.card,'p1','cast',null,null,'${s}');pick.sel={'0':['P:p2']};pick.optSel=[0];pick.force=true;render();doStack();0`);
  for(let g=0;g<6&&h.js(`!!pick`);g++){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):'yes')});0`);}
  h.log('Anhelo sacrifié',h.js(`S.perms.length`),'| pile',h.js(`S.stack.map(x=>x.name).join(' + ')`));
};
