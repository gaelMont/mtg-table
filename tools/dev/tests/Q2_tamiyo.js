// Tamiyo, Compleated Sage : complétion avec {G/U/P}, +1, -X, -7.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  h.log('loyauté sans PV / avec PV',h.js(`(async()=>0)&&0`)||0,await h.jsa(`const c=await dbCard('Tamiyo, Compleated Sage');const a=addPerm(clone(c),'p1');const b=addPerm(clone(c),'p1',{phyPaid:1});const r=a.counters.loyalty+'/'+b.counters.loyalty;S.perms=[];return r;`));
  for(const n of ['Forest','Island','Forest','Island'])await h.add(n,'battlefield','p1');
  const t=await h.add('Tamiyo, Compleated Sage','hand','p1');
  h.log('4 terrains, coût 5 avec {G/U/P}',h.js(`render();openCheck(Z('p1','hand').find(e=>e.id==='${t}').card,'p1','cast',null,null,'${t}');JSON.stringify({n:compleatedN(pick),sans:(pick.phyLife=false,0)})`));
  h.js(`pick.phyLife=true;render();doStack();0`);h.log('pile',h.js(`S.stack.map(s=>s.name+' '+s.phyPaid).join()`),'PV',h.js(`P_('p1').life`));
  h.js(`resolveTop();render();0`);const u=h.js(`S.perms.find(p=>p.card.name.startsWith('Tamiyo')).uid`);
  const L=()=>h.js(`S.perms.find(p=>p.uid==='${u}').counters.loyalty`);h.log('loyauté',L());
  const use=(i,tg,x)=>{h.js(`S.perms.find(p=>p.uid==='${u}').pwUsed=0;openCheck(null,null,'ability','${u}',${i});pick.sel=${JSON.stringify(tg?{'0':[tg]}:{})};${x!=null?`pick.x=${x};`:''}render();doStack();0`);h.js(`resolveTop();render();0`);};
  const b=await h.add('Grizzly Bears','battlefield','p2');use(0,b);
  h.log('+1',h.js(`(()=>{const p=S.perms.find(p=>p.uid==='${b}');return [p.tapped,JSON.stringify(compute(S).X.objs['${b}'].abilities.length),p.noUntapNext||p.skipUntap||0].join(' ')})()`),'loyauté',L());
  h.js(`S.turn++;S.turnOf??={};S.active='p2';S.phase='untap';enterStep('untap');0`);const tp=()=>h.js(`S.perms.find(p=>p.uid==='${b}').tapped`);h.log(' 1er dégagement : engagé',tp());
  h.js(`S.turn++;S.active='p2';S.phase='untap';enterStep('untap');0`);h.log(' 2e : engagé',tp());
  h.js(`S.active='p1';S.phase='main1';S.stack=[];S.pending=[];0`);
  const g=await h.add('Grizzly Bears','graveyard','p1');use(1,'Z:'+g,2);
  h.log('-X=2',h.js(`Z('p1','exile').map(e=>e.card.name).join()`),'jetons',h.js(`S.perms.filter(p=>p.card.token&&p.card.name==='Grizzly Bears').length`),'loyauté',L());
  h.js(`S.perms.find(p=>p.uid==='${u}').counters.loyalty=7;0`);use(2);
  h.log('-7',h.js(`S.perms.filter(p=>p.card.token).map(p=>p.card.name).join()`));
};
