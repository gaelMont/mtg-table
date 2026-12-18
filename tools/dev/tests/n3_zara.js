// Zara, Renegade Recruiter : prend une créature de la main du défenseur, engagée et attaquante, rendue à la fin du tour (508.4, 603.7).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];pick=null;S.active='p1';S.phase='attack';0`);
  const z=await h.add('Zara, Renegade Recruiter','battlefield','p1');
  await h.add('Hill Giant','hand','p2');await h.add('Island','hand','p2');
  const st=()=>h.js(`S.perms.filter(p=>p.card.name==='Hill Giant').map(p=>p.controller+(p.tapped?' T':'')+' att='+(S.combat.attackers[p.uid]||'-')).join('|')||'aucune'`);
  const hand=()=>h.js(`Z('p2','hand').map(e=>e.card.name).sort().join(',')||'-'`);
  h.js(`ensureCombat();const p=S.perms.find(x=>x.uid==='${z}');p.summoning=false;p.enteredTurn=-9;S.combat.attackers['${z}']='p2';emit({type:'attacks',uid:'${z}',defender:'p2'},compute(S).X);pushPending();0`);
  for(let i=0;i<6&&(h.js(`S.stack.length`)||h.js(`!!pick`));i++){
    if(h.js(`S.stack.length`))h.js(`resolveTop();0`);
    while(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.log(' q :',q.key.replace(/\d+/g,'N'));
      const hg=h.js(`(Z('p2','hand').find(e=>e.card.name==='Hill Giant')||{}).id||''`);
      h.js(q.key==='may'?`answer('yes')`:`answer([${JSON.stringify(hg)}])`);}
  }
  h.log(' apres attaque :',await st(),'| main p2 :',await hand());
  h.js(`S.active='p2';fireDelayed('end');pushPending();0`);
  for(let i=0;i<6&&(h.js(`S.stack.length`)||h.js(`!!pick`));i++){
    if(h.js(`S.stack.length`))h.js(`resolveTop();0`);
    while(h.js(`!!pick`))h.js(`answer('yes')`);}
  h.log(' fin de tour :',await st(),'| main p2 :',await hand());
};
