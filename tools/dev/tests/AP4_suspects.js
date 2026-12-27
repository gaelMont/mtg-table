// Suspects d'oracle : Dream Eater, Feast of Blood, Gorex, Gravestorm, Heroes' Podium, Hidden Strings, Soulstoke, Increasing Vengeance, Watchtower.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.loop=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];pick=null;S.active='p1';S.phase='main1';for(const p of S.players){p.life=40;for(const z of ['hand','graveyard','exile','library'])p.zones[z].length=0;}render();0`);
  let choose=q=>q.key.startsWith('nt:')?[]:q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):q.a[0][0];const vus=[];
  const drain=()=>{for(let n=0;n<20&&h.js(`!!(S.stack.length||S.pending.length||pick)`);n++){
    if(h.js(`!!pick&&!!pick.qs`)){const q=h.js(`pick.qs[pick.i]`);vus.push(q.key.split(':')[0]+(q.pickMin!=null?'/'+q.pickMin:''));h.js(`answer(${JSON.stringify(choose(q))})`);}
    else if(h.js(`!!pick`))h.js(`doStack();0`);else if(h.js(`S.pending.length`))h.js(`pushPending();0`);else h.js(`resolveTop();0`);}};
  const names=(z,p='p1')=>h.js(`Z('${p}','${z}').map(e=>e.card.name).sort().join()||'-'`);
  const cast=(id,sel,p='p1')=>h.js(`openCheck(Z('${p}','hand').concat(Z('${p}','graveyard')).find(e=>e.id==='${id}').card,'${p}','cast',null,null,'${id}');${sel?`pick.sel=${JSON.stringify(sel)};`:''}pick.autopay=false;render();doStack();0`);
  const act=(u,sel)=>h.js(`openCheck(null,null,'ability','${u}',0);${sel?`pick.sel=${JSON.stringify(sel)};`:''}pick.autopay=false;if(pick.x!==undefined)pick.x=2;render();doStack();0`);

  reset();const f=await h.add('Feast of Blood','hand');await h.add('Vampire Nighthawk');
  const ok=()=>h.js(`openCheck(Z('p1','hand')[0].card,'p1','cast',null,null,'${f}');const r=timing(pick.card,'p1','cast').ok;pick=null;r`);
  const a1=ok();await h.add('Vampire Nighthawk');h.log('Feast, 1 puis 2 vampires',a1,ok());

  reset();await h.add('Dream Eater','hand');await h.add('Grizzly Bears','battlefield','p2');
  h.js(`addPerm(clone(Z('p1','hand')[0].card),'p1',{});emit({type:'etb',uid:S.perms.find(p=>p.card.name==='Dream Eater').uid},compute(S).X);0`);
  choose=q=>q.key==='may'?'no':q.opts?[]:q.a[0][0];vus.length=0;
  for(let n=0;n<8;n++){if(h.js(`!!pick&&!pick.qs`)){h.js(`pick.sel={'0':[S.perms.find(p=>p.card.name==='Grizzly Bears').uid]};render();doStack();0`);}else drain();}
  h.log('Dream Eater refus : question may',vus.includes('may'),'| Bears en jeu',h.js(`S.perms.some(p=>p.card.name==='Grizzly Bears')`));

  reset();const g=await h.add('Gorex, the Tombshell');for(const n of ['Grizzly Bears','Llanowar Elves']){await h.add(n,'exile');}
  h.js(`Z('p1','exile').forEach(e=>e.exiledWith='${g}');emit({type:'attacks',uid:'${g}'},compute(S).X);0`);vus.length=0;choose=q=>q.opts?[q.opts[0][0]]:q.a[0][0];drain();
  h.log('Gorex : questions',vus.join()||'aucune','| cartes en main',h.js(`Z('p1','hand').length`));

  for(const take of [false,true]){reset();await h.add('Gravestorm');await h.add('Forest','library');await h.add('Grizzly Bears','graveyard','p2');
    h.js(`enterStep('upkeep');pushPending();0`);if(h.js(`!!pick&&!pick.qs`))h.js(`pick.sel={'0':['P:p2']};render();doStack();0`);
    vus.length=0;choose=q=>q.key.startsWith('z:')?(take?[q.opts[0][0]]:[]):q.key.startsWith('em:')?['yes']:q.opts?[q.opts[0][0]]:q.a[0][0];drain();
    h.log('Gravestorm exile',take,'| questions',vus.join(),'| cimetière p2',names('graveyard','p2'),'| main',names('hand'));}

  reset();const pod=await h.add("Heroes' Podium");await h.add('Mountain');await h.add('Mountain');await h.add('Isamaru, Hound of Konda','library');
  act(pod);vus.length=0;choose=q=>q.opts?[]:q.a[0][0];drain();h.log('Podium sans prendre : questions',vus.join(),'| main',names('hand'));

  reset();const hs=await h.add('Hidden Strings','hand');const l1=await h.add('Forest');const l2=await h.add('Island');
  cast(hs,{'0':[l1],'0b':[l2]});vus.length=0;choose=q=>q.key.startsWith('tu:')?'tap':q.opts?[]:'no';drain();
  h.log('Hidden Strings questions',vus.join(),'engagés',h.js(`S.perms.filter(p=>p.tapped).length`));

  reset();const so=await h.add('Incandescent Soulstoke');await h.add('Mountain');await h.add('Mountain');await h.add('Air Elemental','hand');
  h.js(`S.perms[0].enteredTurn=-1;0`);act(so);vus.length=0;choose=q=>q.opts?[]:q.a[0][0];drain();h.log('Soulstoke sans mettre : main',names('hand'),vus.join());

  for(const zone of ['hand','graveyard']){reset();for(let i=0;i<7;i++)await h.add('Mountain');const s=await h.add('Shock','hand');const v=await h.add('Increasing Vengeance',zone);
    cast(s,{'0':['P:p2']});const top=h.js(`S.stack[S.stack.length-1].uid`);
    cast(v,{'0':['S:'+top]});vus.length=0;choose=q=>q.opts?[]:q.a[0][0];drain();h.log('Vengeance depuis',zone,'| vie p2',h.js(`P_('p2').life`));}

  for(const top of ['Forest','Grizzly Bears']){reset();const w=await h.add('Isolated Watchtower');await h.add('Mountain');await h.add('Mountain');for(let i=0;i<5;i++)await h.add('Swamp','battlefield','p2');await h.add(top,'library');
    act(w);vus.length=0;choose=q=>q.key.startsWith('g:')?q.opts.slice(0,1).map(o=>o[0]):q.opts?[]:q.a[0][0];drain();
    h.log('Watchtower',top,'| questions',vus.join(),'| en jeu',h.js(`S.perms.some(p=>p.card.name==='${top}'&&p.controller==='p1'&&p.tapped)`),'| dessus',h.js(`Z('p1','library')[0]?.card.name||'-'`));}
};
