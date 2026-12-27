// Firemind Vessel : paiement automatique avec deux couleurs différentes (jamais deux fois la même), seul ou doublé par Mana Reflection.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';render();0`);
  const untap=()=>h.js(`S.perms.forEach(p=>p.tapped=false);render();0`);
  const pay=c=>h.js(`(()=>{const r=payable('p1','${c}',0,compute(S).X);return r.ok?'ok '+(r.sources||[]).map(s=>s.name).join('+')+' '+(r.used||[]).length:'non ('+r.missing+')'})()`);
  reset();await h.add('Firemind Vessel');untap();for(const c of ['{W}{U}','{2}','{U}{U}','{1}{R}','{W/U}{W}'])h.log('seul',c,':',pay(c));
  await h.add('Island');h.log('avec Island {U}{U} :',pay('{U}{U}'),'| {U}{U}{U} :',pay('{U}{U}{U}'));
  reset();await h.add('Firemind Vessel');await h.add('Mana Reflection');untap();for(const c of ['{U}{U}','{U}{U}{R}{R}','{U}{U}{U}','{W}{U}{B}'])h.log('doublé',c,':',pay(c));
};
