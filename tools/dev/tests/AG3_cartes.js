// AG3 : Induce Despair, Imperiosaur (mana de terrains de base), Imminent Doom, Immerwolf (ne se transforme pas).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.effects=[];S.mpool={};pick=null;S.active='p1';S.phase='main1';0`);
  const pay=(n)=>h.jsa(`const c=await dbCard(${JSON.stringify(n)});PAYCTX={card:c,ability:false};const r=payable('p1',c.cost,0,compute(S).X);PAYCTX=null;return r.ok;`);
  reset();for(let i=0;i<4;i++)await h.add('Llanowar Elves','battlefield','p1');h.js(`S.perms.forEach(p=>p.enteredTurn=-1);0`);
  h.log('4 elfes',await pay('Imperiosaur'),'Grizzly Bears',await pay('Grizzly Bears'));
  reset();for(let i=0;i<4;i++)await h.add('Forest','battlefield','p1');h.log('4 forêts',await pay('Imperiosaur'));
  reset();for(let i=0;i<3;i++)await h.add('Forest','battlefield','p1');await h.add("Mirari's Wake",'battlefield','p1');
  h.log('3 forêts + Mirari\'s Wake (pas un terrain)',await pay('Imperiosaur'),'Grizzly Bears',await pay('Grizzly Bears'));
  reset();h.js(`poolAdd('p1','G','',4);0`);h.log('réserve sans origine',await pay('Imperiosaur'));
  reset();h.js(`poolAdd('p1','G','',4,false,false,true);0`);h.log('réserve de forêts',await pay('Imperiosaur'));

  reset();const w=await h.add('Immerwolf','battlefield','p1');
  const tr=(u)=>h.jsa(`const m=[];runActions([{do:'transform',to:'self'}],{uid:'t',kind:'ability',controller:'p1',srcUid:'${u}',src:{controller:'p1',name:'test',uid:'${u}'},params:{}},compute(S).X,m,{},'k'+S.nextId++);return 0;`);
  const st=(u)=>h.js(`!!S.perms.find(p=>p.uid==='${u}').transformed`);
  const hw=await h.add('Mayor of Avabruck','battlefield','p1');await tr(hw);h.log('loup-garou humain transformé',st(hw));
  await tr(hw);h.log('face non humaine : reste transformée',st(hw));
  const hw2=await h.add('Mayor of Avabruck','battlefield','p2');await tr(hw2);await tr(hw2);h.log('adversaire : revient',!st(hw2));
  h.log('force Immerwolf',h.js(`compute(S).X.objs['${w}'].p`));

  const flush=()=>{let n=0;while(n++<20){h.js(`render();0`);if(h.js(`!!pick&&pick.mode==='choice'`)){h.js(`answer('yes')`);continue;}
    if(h.js(`S.pending.length`)){h.js(`pushPending();0`);if(h.js(`S.stack.length`))continue;}if(h.js(`S.stack.length`)){h.js(`resolveTop();0`);continue;}break;}};
  reset();const d=await h.add('Imminent Doom','battlefield','p1');h.log('doom à l\'arrivée',h.js(`S.perms.find(p=>p.uid==='${d}').counters.doom`));
  const cast=(n,mv)=>h.jsa(`const c=await dbCard(${JSON.stringify(n)});const so={uid:'s'+(S.nextId++),kind:'spell',name:c.name,card:c,controller:'p1',params:{}};S.stack.push(so);emit({type:'cast',player:'p1',card:c,obj:{...cardAsObj(c,'p1'),mv:${mv}},spellMv:${mv},uid:so.uid},compute(S).X);return 0;`);
  await cast('Grizzly Bears',2);h.log('sort VM 2 :',h.js(`S.pending.length`));
  h.js(`S.stack=[];0`);await cast('Shock',1);h.log('sort VM 1 :',h.js(`S.pending.length`));
  const run=()=>{h.js(`pushPending();0`);h.js(`resolveTop();0`);let n=0;while(h.js(`!!pick&&!!pick.qs`)&&n++<6){const q=h.js(`JSON.stringify(pick.qs[pick.i])`);h.log('question',q.slice(0,200));const o=JSON.parse(q);const v=(o.a||[]).map(x=>x[0]).find(x=>x==='p2');h.js(`answer(${JSON.stringify(v||o.a?.[0]?.[0]||'yes')})`);}};
  h.js(`S.stack=[];0`);run();h.log('PV p2',h.js(`P_('p2').life`),h.js(`P_('p1').life`),'doom',h.js(`S.perms.find(p=>p.uid==='${d}').counters.doom`),h.js(`S.stack.length`),h.js(`pick?pick.mode:'-'`));

  reset();const big=await h.add('Colossal Dreadmaw','hand','p1');const ours=await h.add('Grizzly Bears','battlefield','p2');await h.add('Craw Wurm','battlefield','p2');
  const id=await h.add('Induce Despair','hand','p1');for(let i=0;i<3;i++)await h.add('Swamp','battlefield','p1');
  h.log('coût',h.js(`JSON.stringify(xCosts({player:'p1',kind:'cast',from:'${id}',card:locate('${id}').e.card,x:0}).map(e=>e.kind))`));
  h.js(`openCheck(locate('${id}').e.card,'p1','cast',null,null,'${id}');pick.sel={'0':['${ours}']};pick.xs=[['${big}']];render();doStack();0`);
  h.log('pile',h.js(`S.stack.map(s=>s.name+' '+JSON.stringify(s.params?._cost?.mv)).join(',')`));h.js(`resolveTop();render();0`);
  h.log('Bears p2',h.js(`String(compute(S).X.objs['${ours}']?.p??'morte')`),'Dreadmaw en main',h.js(`Z('p1','hand').some(e=>e.id==='${big}')`));
};
