// Mavinda + Kess : le joueur choisit la permission utilisée (601.2b)
module.exports=async(W,h)=>{
  const run=()=>h.js(`let g=0;while((S.pending.length||S.stack.length||pick)&&g++<30){if(pick){const q=pick.qs?.[pick.i];if(!q){doStack();continue;}const o=(q.opts||q.a||[]).map(x=>x[0]);answer(q.pickN?o.slice(0,q.pickN):[o[0]]);}else if(S.pending.length)pushPending();else resolveTop();}0`);
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};S.active='p1';S.phase='main1';for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];}0`);
  const m=await h.add("Mavinda, Students' Advocate");await h.add('Kess, Dissident Mage');
  const gg=await h.add('Giant Growth','graveyard','p1');
  h.js(`R.X=compute(S).X;openCheck(null,null,'ability','${m}',0);pick.sel={0:['Z:${gg}']};render();doStack();0`);run();
  const open=`R.X=compute(S).X;openCheck(locate('${gg}').e.card,'p1','cast',null,null,'${gg}');pick.sel={0:['${m}']};`;
  h.log(h.js(`(()=>{${open}const p=permission(pick.card,'${gg}','graveyard','p1');pick=null;return 'défaut : '+p.why+' | choix : '+(p.alts||[]).map(a=>a.why).join(' / ')})()`));
  await h.add('Forest');
  h.js(`${open}S.ts.permPref={'${gg}':permission(pick.card,'${gg}','graveyard','p1').alts.find(a=>/Kess/.test(a.why)).key};render();doStack();0`);
  h.log('une fois par tour consommée :',h.js(`Object.keys(S.ts.mayUsed||{}).length`));run();
  h.log('exil',h.js(`Z('p1','exile').map(e=>e.card.name).join()`));
};
