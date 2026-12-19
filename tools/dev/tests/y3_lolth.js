// Lolth, Spider Queen : 0 pioche/perd 1, -3 deux Araignées, mort d'une créature = +1 loyauté, -8 emblème (perd autant de PV que la différence jusqu'à 8)
module.exports=async(W,h)=>{
  const ab=(lol,i)=>{h.js(`openCheck(null,null,'ability','${lol}',${i});pick.sel={};render();doStack();0`);h.js(`resolveTop();0`);
    let g=0;while(h.js(`!!pick`)&&g++<6){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'yes')})`);}};
  const loy=l=>h.js(`S.perms.find(p=>p.uid==='${l}').counters.loyalty`);
  const rearm=l=>h.js(`S.perms.find(p=>p.uid==='${l}').pwUsed=0;0`);
  const settle=()=>h.js(`const ans=()=>{let g=0;while(pick&&g++<6){const q=pick.qs[pick.i];const L=q.opts||q.a||[];const o=L.find(x=>x[0]==='yes')||L[0];answer(q.pickN?[o[0]]:o[0]);}};for(let i=0;i<6;i++){ans();pushPending();ans();if(S.stack.length)resolveTop();ans();}0`);
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.loop=null;pick=null;for(const p of S.players)for(const z of Object.keys(p.zones))p.zones[z]=[];S.active='p1';S.phase='main1';S.ts.lifeLost={};0`);
  const lol=await h.add('Lolth, Spider Queen','battlefield','p1');
  h.js(`S.perms.find(p=>p.uid==='${lol}').counters.loyalty=8;0`);
  await h.add('Island','library','p1');
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  h.log('0 : main',h.js(`Z('p1','hand').length`),'PV',h.js(`P_('p1').life`));ab(lol,0);
  h.log(' main',h.js(`Z('p1','hand').length`),'PV',h.js(`P_('p1').life`),'loyauté',loy(lol));
  rearm(lol);ab(lol,1);
  h.log('-3 : Araignées',h.js(`S.perms.filter(p=>p.card.token).length`),'loyauté',loy(lol));
  h.js(`removePerm0('${bear}','gy',compute(S).X);0`);settle();
  h.log('mort d\'une créature : loyauté',loy(lol));
  h.js(`S.perms.find(p=>p.uid==='${lol}').counters.loyalty=8;0`);rearm(lol);
  ab(lol,2);
  h.log('-8 : emblèmes',h.js(`(S.emblems||[]).length`));
  await h.add('Grizzly Bears','battlefield','p1');
  const b2=h.js(`S.perms.find(p=>p.card.name==='Grizzly Bears').uid`);
  const dmg2=async(lost)=>{h.js(`S.ts.lifeLost={p2:${lost}};P_('p2').life=40-${lost};S.pending=[];S.stack=[];emit({type:'damagedOnce',player:'p1',target:'P:p2',toPlayer:'p2',sources:['${b2}'],combat:true,n:3},compute(S).X);0`);
    const before=h.js(`P_('p2').life`);h.log(' déclencheurs en attente',h.js(`S.pending.length`));settle();h.log(' déjà perdu',lost,': PV',before,'->',h.js(`P_('p2').life`));};
  await dmg2(3);await dmg2(0);await dmg2(8);await dmg2(12);
};
