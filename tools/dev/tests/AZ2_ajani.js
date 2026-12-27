// Ajani, Sleeper Agent : complétion (702.150a), +1, -3 réparti, -6 emblème.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';P_('p1').life=20;for(const z of ['hand','library'])Z('p1',z).length=0;0`);
  for(const l of ['Forest','Plains','Forest','Plains'])await h.add(l,'battlefield','p1');
  const id=await h.add('Ajani, Sleeper Agent','hand','p1');
  h.js(`openCheck(Z('p1','hand')[0].card,'p1','cast',null,null,'${id}');pick.phyLife=1;render();doStack();resolveTop();render();0`);
  const aj=()=>h.js(`(()=>{const p=S.perms.find(x=>x.card.name==='Ajani, Sleeper Agent');return p?p.counters.loyalty:'absent'})()`);
  h.log('loyauté payé en PV',aj(),'PV',h.js(`P_('p1').life`));
  const u=h.js(`S.perms.find(x=>x.card.name==='Ajani, Sleeper Agent').uid`);
  const ab=(i,sel)=>{h.js(`S.perms.find(x=>x.uid==='${u}').pwUsed=0;openCheck(null,null,'ability','${u}',${i});pick.sel=${JSON.stringify(sel||{})};render();doStack();0`);h.js(`resolveTop();0`);let n=0;while(h.js(`!!pick`)&&n++<4){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'yes')})`);}};
  await h.add('Grizzly Bears','library','p1');ab(0);
  h.log('+1 créature : main',h.js(`Z('p1','hand').map(e=>e.card.name).join(',')`),'loyauté',aj());
  const a=await h.add('Grizzly Bears','battlefield','p1'),b=await h.add('Hill Giant','battlefield','p1');
  h.js(`S.perms.find(x=>x.uid==='${u}').counters.loyalty=9;0`);
  ab(1,{'0':[a,b]});
  h.log('-3',h.js(`['${a}','${b}'].map(x=>{const o=compute(S).X.objs[x];return o.p+'/'+o.t+(JSON.stringify(o).includes('Vigilance')?' vigilance':'')}).join(' ; ')`),'loyauté',aj());
  ab(2);h.log('-6 emblèmes',h.js(`(S.emblems||[]).length`),'loyauté',aj());
  const bear=await h.add('Grizzly Bears','hand','p1');
  h.js(`S.perms.filter(p=>p.card.types.includes('Land')).forEach(p=>p.tapped=false);openCheck(Z('p1','hand').find(e=>e.id==='${bear}').card,'p1','cast',null,null,'${bear}');doStack();0`);
  let n=0;while(h.js(`S.pending.length>0||!!pick`)&&n++<6){h.js(`if(pick){const q=pick.qs&&pick.qs[pick.i];if(q)answer(q.opts?[q.opts[0][0]]:'P:p2');else{pick.sel={'0':['P:p2']};doStack();}}else pushPending&&pushPending();0`);}
  h.js(`resolveTop();0`);
  h.log('poison p2',h.js(`P_('p2').counters?.poison??P_('p2').poison??0`));
};
