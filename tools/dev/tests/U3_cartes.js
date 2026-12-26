// Scaleguard Sentinels, Scab-Clan Berserker, Sarkhan, Sanguine Spy, Saruman of Many Colors.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';for(const p of S.players){for(const z of ['hand','graveyard','exile']){const L=Z(p.id,z);L.length=0;}p.life=20;}S.ts={};S.log=[];pick=null;S.loop=null;render();0`);
  let rep=null;const run=()=>{for(let g=0;g<20;g++){
    if(h.js(`!!pick`)){const q=h.js(`(()=>{const q=pick.qs?.[pick.i];return q?{a:q.a,o:q.opts,n:q.pickN}:null})()`);if(!q)break;h.js(`answer(${JSON.stringify(q.a?(rep&&q.a.some(x=>x[0]===rep)?rep:q.a[0][0]):q.o.slice(0,q.n||1).map(x=>x[0]))})`);continue;}
    if(h.js(`S.pending.length`)){h.js(`pushPending();render();0`);continue;}
    if(h.js(`S.stack.length&&!S.loop`)){h.js(`resolveTop();0`);continue;}break;}};
  const cast=async(n,pid='p1',sel)=>{const id=await h.add(n,'hand',pid);h.js(`{const e=Z('${pid}','hand').find(x=>x.id==='${id}');openCheck(e.card,'${pid}','cast',null,null,e.id);${sel||''}render();doStack();}0`);};
  // Scaleguard
  for(const [nom,z] of [['sans Dragon',null],['Dragon contrôlé','battlefield'],['Dragon en main révélé','hand']]){
    reset();if(z)await h.add('Shivan Dragon',z,'p1');await cast('Scaleguard Sentinels','p1',z==='hand'?`pick.optSel=[0];pick.xs=[[Z('p1','hand')[0].id]];`:'');run();
    h.log('Scaleguard',nom,h.js(`JSON.stringify(S.perms.find(p=>p.card.name==='Scaleguard Sentinels')?.counters)`));}
  // Berserker
  for(const ren of [false,true]){reset();const b=await h.add('Scab-Clan Berserker');h.js(`S.perms[0].renowned=${ren};S.active='p2';0`);await cast('Opt','p2');run();h.log('Berserker renommée',ren,'PV p2',h.js(`P_('p2').life`));}
  // Sarkhan
  reset();await cast('Sarkhan, Dragon Ascendant');run();h.log('Sarkhan sans Dragon, Trésors',h.js(`S.perms.filter(p=>p.card.name==='Treasure').length`));
  reset();await h.add('Shivan Dragon','hand','p1');await cast('Sarkhan, Dragon Ascendant');run();h.log('Sarkhan Dragon en main, Trésors',h.js(`S.perms.filter(p=>p.card.name==='Treasure').length`));
  await cast('Shivan Dragon');run();h.log('après Dragon',h.js(`(()=>{const o=Object.values(compute(S).X.objs).find(o=>o.name==='Sarkhan, Dragon Ascendant');return o.p+'/'+o.t+' '+o.sub.join(',')+' '+o.abilities.filter(a=>a.kind==='keyword').map(a=>a.name).join(',')})()`));
  // Spy
  for(const L of [['Opt','Grizzly Bears','Forest','Shivan Dragon','Colossal Dreadmaw'],['Opt','Grizzly Bears','Forest','Shivan Dragon','Divination','Colossal Dreadmaw','Serra Angel']]){
    reset();await h.add('Sanguine Spy');for(const n of L.slice(0,L.length===5?4:7))await h.add(n,'graveyard');h.js(`S.phase='end';emit({type:'step',step:'end',player:'p1',active:'p1'},compute(S).X);0`);run();
    h.log('Spy VM',h.js(`new Set(Z('p1','graveyard').map(e=>e.card.mv||0)).size`),'PV',h.js(`P_('p1').life`),'main',h.js(`Z('p1','hand').length`));}
  // Saruman
  reset();await h.add('Saruman of Many Colors');await h.add('Divination','graveyard','p2');await h.add('Time Warp','graveyard','p2');await h.add('Divination','graveyard','p1');
  await cast('Grizzly Bears');run();await cast('Hill Giant');
  for(let g=0;g<3&&!h.js(`S.pending.length`);g++);
  run();
  h.log('Saruman cimetière p2',h.js(`Z('p2','graveyard').map(e=>e.card.name).filter(n=>n==='Divination'||n==='Time Warp').join(',')`),'exil p2',h.js(`Z('p2','exile').map(e=>e.card.name).join(',')`));
  
  h.log('boucle',h.js(`JSON.stringify(S.loop&&{k:S.loop.kind,l:(S.loop.castable||[]).map(id=>locate(id).e.card.name)})`));
  h.js(`{const e=locate(S.loop.castable[0]).e;openCheck(e.card,'p1','cast',null,null,e.id);render();doStack();}0`);
  h.log('copie sur la pile',h.js(`S.stack.map(x=>x.name).join(',')`));
  // Ward
  for(const paye of [0,1]){
  rep=paye?'paid':'notpaid';reset();const s=await h.add('Saruman of Many Colors');await h.add('Divination','hand','p2');h.js(`S.active='p2';0`);await h.add('Mountain','battlefield','p2');await h.add('Mountain','battlefield','p2');
  await cast('Shock','p2',`pick.sel={'0':['${s}']};`);run();h.log(h.js(`S.log.map(l=>(l.msg||l.text||l).toString()).filter(t=>/Garde|paie|contre|Shock/i.test(t)).map(t=>t.slice(0,220)).join(' // ')`));h.log('Garde payée',paye,': main p2',h.js(`Z('p2','hand').map(e=>e.card.name).join(',')`),'gy p2',h.js(`Z('p2','graveyard').map(e=>e.card.name).join(',')`),'blessures',h.js(`S.perms.find(p=>p.uid==='${s}')?.damage||0`));}
};
