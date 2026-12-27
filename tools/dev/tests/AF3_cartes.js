// AF3 : Karmic Justice (détruit par un adversaire), Kambal (copies des jetons), Johan (attaquer n'engage pas), Jeska (commandants lancés).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.effects=[];pick=null;S.active='p1';S.phase='main1';0`);
  const names=pl=>h.js(`S.perms.filter(p=>p.controller==='${pl}').map(p=>p.card.name+(p.tapped?'(T)':'')).sort().join(',')`);
  const flush=()=>{let n=0;while(n++<20){h.js(`render();0`);if(h.js(`!!pick&&pick.mode==='choice'`)){h.js(`answer('yes')`);continue;}
    if(h.js(`S.pending.length`)){h.js(`pushPending();0`);if(h.js(`S.stack.length`))continue;}if(h.js(`S.stack.length`)){h.js(`resolveTop();0`);continue;}break;}};
  const lance=(nom,pl,uid)=>h.jsa(`const c=await dbCard(${JSON.stringify(nom)});const so={uid:'s'+(S.nextId++),kind:'spell',name:c.name,card:c,controller:'${pl}',src:{controller:'${pl}',name:c.name},params:{}};const X=compute(S).X;runActions(c.spell.actions,so,X,${uid?`['${uid}']`:'c.spell.affects?evalSel(c.spell.affects,X,{controller:so.controller}):[]'},{},'k'+S.nextId);return 0;`);
  const pend=()=>h.js(`S.pending.map(t=>t.srcName+'|'+(t.ab.target?.ctlEvBy||'')).join(';')`);
  reset();await h.add('Karmic Justice','battlefield','p1');const s=await h.add('Sol Ring','battlefield','p1');await h.add('Forest','battlefield','p2');
  await lance('Vindicate','p1',s);h.log('détruit par soi : déclenchements',h.js(`S.pending.length`));
  reset();await h.add('Karmic Justice','battlefield','p1');const g=await h.add('Grizzly Bears','battlefield','p1');
  await lance('Vindicate','p2',g);h.log('créature détruite par un adversaire',h.js(`S.pending.length`));
  reset();const kj=await h.add('Karmic Justice','battlefield','p1');await lance('Vindicate','p2',kj);h.log('elle-même détruite',pend());await h.add('Forest','battlefield','p2');await h.add('Grizzly Bears','battlefield','p1');const sol=h.js(`S.perms.find(p=>p.card.name==='Forest').uid`);h.js(`S.pending[0].sel=['${sol}'];pushPending();resolveTop();0`);flush();h.log('après résolution p2',names('p2'));
  reset();await h.add('Karmic Justice','battlefield','p1');await h.add('Sol Ring','battlefield','p1');await lance('Purify','p2');h.log('destructions de masse : déclenchements',h.js(`S.pending.length`));
  reset();await h.add('Kambal, Profiteering Mayor','battlefield','p1');h.js(`S.pending=[];S._turnTrig=null;0`);
  await h.jsa(`runActions([{do:'token',name:'tk:g_3_3_beast',n:2}],{uid:'x',controller:'p2',src:{controller:'p2',name:'test'},params:{}},compute(S).X,[],{},'kk1');return 0;`);
  h.log('Kambal : en attente',h.js(`S.pending.map(t=>(t.ev.uids||[]).length).join(',')`));flush();
  h.log('p1',names('p1'),'PV',h.js(`P_('p1').life+'/'+P_('p2').life`));
  await h.jsa(`runActions([{do:'token',name:'tk:g_3_3_beast',n:1}],{uid:'y',controller:'p2',src:{controller:'p2',name:'test'},params:{}},compute(S).X,[],{},'kk2');return 0;`);flush();
  h.log('deuxième fois ce tour : jetons p1',h.js(`S.perms.filter(p=>p.controller==='p1'&&p.card.token).length`));
  reset();const j=await h.add('Johan','battlefield','p1');const b=await h.add('Grizzly Bears','battlefield','p1');
  const jd=async()=>h.jsa(`const c=await dbCard('Johan');runActions(c.abilities[0].do,{uid:'j',kind:'ability',controller:'p1',srcUid:'${j}',src:{controller:'p1',name:'Johan',uid:'${j}'},params:{}},compute(S).X,[],{},'jj'+(S.nextId++));render();return 0;`);
  await jd();h.log('Johan peut attaquer',h.js(`!rulesOf(compute(S).X,['cantAttack']).some(({r,src,remembered})=>inRule(r.affects,src,'${j}',compute(S).X,remembered))`));
  h.log('ours : pas engagé',h.js(`attackNoTap(compute(S).X,'${b}')`));
  h.js(`S.perms.find(p=>p.uid==='${j}').tapped=true;0`);h.log('Johan engagé : pas engagé ?',h.js(`attackNoTap(compute(S).X,'${b}')`));
  reset();h.js(`P_('p1').cmdCasts={'Jeska, Thrice Reborn':2,'Kraum':1};0`);
  const je=await h.add('Jeska, Thrice Reborn','battlefield','p1');h.log('loyauté',h.js(`S.perms.find(p=>p.uid==='${je}')?.counters.loyalty`));
  const v=await h.add('Grizzly Bears','battlefield','p1');
  await h.jsa(`const c=await dbCard('Jeska, Thrice Reborn');runActions(c.activations[0].actions,{uid:'jk',kind:'ability',controller:'p1',srcUid:'${je}',src:{controller:'p1',name:c.name,uid:'${je}'},params:{}},compute(S).X,['${v}'],{},'jk1');render();return 0;`);
  h.js(`const X=compute(S).X;dealDmg(srcOfObj(X.objs['${v}']),'P:p2',2,true,X);0`);h.log('Jeska : PV p2 après 2 blessures triplées',h.js(`P_('p2').life`));
  h.js(`const X=compute(S).X;dealDmg(srcOfObj(X.objs['${v}']),'P:p2',1,false,X);0`);h.log('hors combat',h.js(`P_('p2').life`));
  reset();await h.add('Kambal, Profiteering Mayor','battlefield','p1');h.js(`S._turnTrig=null;0`);
  await h.jsa(`runActions([{do:'token',name:'tk:g_3_3_beast',n:1}],{uid:'z',controller:'p2',src:{controller:'p2',name:'test'},params:{}},compute(S).X,[],{},'kk3');return 0;`);
  h.js(`for(const p of S.perms.filter(p=>p.controller==='p2'))removePerm(p.uid,'gy',compute(S).X);0`);flush();h.log('jeton parti avant résolution : p1',names('p1'));
};
