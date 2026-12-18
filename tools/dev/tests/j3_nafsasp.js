// Nafs Asp : le joueur blessé perd 1 PV à son prochain pas de pioche sauf s'il paie {1} (603.7c)
module.exports=async(W,h)=>{
  const asp=await h.add('Nafs Asp','battlefield','p1');
  await h.add('Forest','battlefield','p2');
  const life=()=>h.js(`S.players.find(p=>p.id==='p2').life`);
  const dmg=()=>{h.js(`S.stack=[];S.pending=[];const X=compute(S).X;const src=S.perms.find(p=>p.uid==='${asp}');emit({type:'damage',uid:src.uid,src:X.objs[src.uid],target:'P:p2',toPlayer:'p2',toCreature:false,combat:true,n:1},X);pushPending();0`);
    let g=0;while(h.js(`S.stack.length`)&&g++<4)h.js(`resolveTop();0`);};
  const draw=(pay)=>{h.js(`S.active='p2';S.stack=[];S.pending=[];fireDelayed('draw');pushPending();0`);
    h.js(`resolveTop();0`);let g=0;while(h.js(`!!pick`)&&g++<4)h.js(`const q=pick.qs[pick.i];answer('${pay?'paid':'notpaid'}');0`);};
  h.log('départ',await life(),'différées',h.js(`S.delayed.length`));
  dmg();h.log('après blessure',await life(),'différées',h.js(`S.delayed.length+(S.delayed[0]?':'+S.delayed[0].onlyPlayer:'')`));
  h.js(`S.active='p1';fireDelayed('draw');S.pending=[];0`);h.log('pas de pioche de p1 : toujours en attente',h.js(`S.delayed.length`));
  draw(false);h.log('pas payé',await life(),'différées',h.js(`S.delayed.length`));
  dmg();draw(true);h.log('payé',await life(),'différées',h.js(`S.delayed.length`));
};
