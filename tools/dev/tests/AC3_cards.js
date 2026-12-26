// Mathas (capacité accordée « tant que » marqueur prime), Masterful Replication (copie), Master of Ceremonies (choix des adversaires), Marshland Bloodcaster (payer PV).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];pick=null;S.active='p1';S.phase='main1';0`);
  const run=(card,sel,aff,ans='{}',src='null')=>h.jsa(`const c=await dbCard(${JSON.stringify(card)});const so={name:c.name,controller:'p1',params:{},srcUid:${src}};try{return runActions(${sel},so,compute(S).X,${aff},${ans},'t').join(' | ');}catch(e){if(e.__need)return 'choix : '+e.__need.q+' ['+e.__need.opts.map(o=>o[1]).join(', ')+']';throw e;}`);
  for(const n of ['Mathas, Fiend Seeker','Masterful Replication','Master of Ceremonies','Marshland Bloodcaster'])h.log(n,await h.jsa(`return (await dbCard(${JSON.stringify(n)})).cov;`));
  // Mathas
  reset();
  const m=await h.add('Mathas, Fiend Seeker','battlefield','p1');const g=await h.add('Grizzly Bears','battlefield','p2');
  h.log(await run('Mathas, Fiend Seeker','c.abilities.find(a=>a.kind==="triggered").do',`['${g}']`,'{}',`'${m}'`));
  const trig=`(()=>{const o=compute(S).X.objs['${g}'];return (o.abilities||[]).filter(a=>a.kind==='triggered').length})()`;
  h.log('capacités accordées',h.js(trig));
  h.js(`S.perms.find(p=>p.uid==='${g}').counters={};render();0`);
  h.log('sans marqueur',h.js(trig));
  h.js(`S.perms.find(p=>p.uid==='${g}').counters={bounty:1};render();0`);
  h.log('marqueur remis, capacité non rendue',h.js(trig));
  // Mathas : mort avec la prime
  reset();
  const g2=await h.add('Grizzly Bears','battlefield','p2');
  await run('Mathas, Fiend Seeker','c.abilities.find(a=>a.kind==="triggered").do',`['${g2}']`);
  const before=h.js(`S.players.map(p=>p.life+'/'+Z(p.id,'hand').length).join(' ')`);
  await h.add('Forest','library','p1');await h.add('Forest','library','p3');await h.add('Forest','library','p4');
  h.js(`(()=>{const X=compute(S).X;runActions([{do:'destroy',to:'target'}],{name:'x',controller:'p1',params:{},srcUid:null},X,['${g2}'],{},'d');flushBatch(X);render();pushPending();})();0`);
  h.js(`if(S.pending.length)pushPending();0`);h.js(`resolveTop();render();0`);
  h.log('avant',before,'après',h.js(`S.players.map(p=>p.life+'/'+Z(p.id,'hand').length).join(' ')`));
  // Masterful Replication
  reset();
  const sr=await h.add('Sol Ring','battlefield','p1');await h.add('Ornithopter','battlefield','p1');await h.add('Ornithopter','battlefield','p2');await h.add('Grizzly Bears','battlefield','p1');
  h.log(await run('Masterful Replication','c.spell.modes[1].actions',`['${sr}']`));
  h.log(h.js(`(()=>{const X=compute(S).X;return S.perms.map(p=>p.controller+':'+X.objs[p.uid].name).join(', ')})()`));
  // Master of Ceremonies
  reset();
  for(const p of ['p1','p2','p3','p4'])await h.add('Forest','library',p);
  const hands=h.js(`S.players.map(p=>Z(p.id,'hand').length).join(',')`);
  h.log(await run('Master of Ceremonies','c.abilities[0].do','[]'));
  h.log(await run('Master of Ceremonies','c.abilities[0].do','[]',`{'oc:0:p2':['0'],'oc:0:p3':['1'],'oc:0:p4':['2']}`));
  h.log(h.js(`S.perms.map(p=>p.controller+':'+p.card.name).join(', ')`));
  reset();await h.add('Forest','library','p2');
  h.log(await run('Master of Ceremonies','c.abilities[0].do','[]',`{'oc:0:p2':['2']}`),'mains',hands,'->',h.js(`S.players.map(p=>Z(p.id,'hand').length).join(',')`));
  reset();h.log(await run('Master of Ceremonies','c.abilities[0].do','[]',`{'oc:0:p2':['1']}`));h.log(h.js(`S.perms.map(p=>p.controller+':'+p.card.name).join(', ')`));
  // Marshland Bloodcaster
  reset();
  const gr=await h.add('Grizzly Bears','hand','p1');
  const ways=`(()=>{const pk={kind:'cast',player:'p1',from:'${gr}',fromZone:'hand',card:locate('${gr}').e.card,xs:{},optSel:[],way:-1};return waysFor(pk).map(x=>x.w.label+' | coût['+(costOf({...pk,way:x.i,wayObj:x.w})||'')+'] '+JSON.stringify(x.w.extra)).join(' ; ')||'aucune'})()`;
  h.log('avant',h.js(ways));
  await run('Marshland Bloodcaster','c.activations[0].actions','[]');
  h.log('après',h.js(ways));
  await h.add('Thalia, Guardian of Thraben','battlefield','p2');const bolt=await h.add('Lightning Bolt','hand','p1');
  const tax=ways.split(gr).join(bolt);h.log('avec Thalia',h.js(tax));
  h.js(`openCheck(locate('${gr}').e.card,'p1','cast',null,null,'${gr}');0`);
  h.js(`pick.way=waysFor(pick)[0].i;pick.wayObj=waysFor(pick)[0].w;render();0`);
  const v=h.js(`P_('p1').life`);h.js(`doStack();0`);
  h.log('PV',v,'->',h.js(`P_('p1').life`),'pile',h.js(`S.stack.map(x=>x.name).join()`),'emblèmes',h.js(`S.emblems.length`));
};
