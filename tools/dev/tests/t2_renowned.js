// Relic Seeker : quand elle devient renommée (702.112b), recherche d'un équipement. Seule la première blessure de combat au joueur compte.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});0`);
  const w=await h.add('Relic Seeker','battlefield','p1');
  await h.add('Lightning Greaves','library','p1');await h.add('Grizzly Bears','library','p1');
  const res=()=>h.js(`for(let i=0;i<6&&(S.stack.length||S.pending.length);i++){if(pick)break;pushPending();if(S.stack.length)resolveTop();}0`);
  const hit=()=>h.js(`emit({type:'damage',uid:'${w}',src:S.perms.find(p=>p.uid==='${w}'),target:'P:p2',toPlayer:'p2',toCreature:false,combat:true,n:2},compute(S).X);pushPending();0`);
  await hit();await res();
  h.log('choix en cours :',h.js(`pick?pick.mode:'aucun'`));
  h.log('proposition :',h.js(`pick&&pick.qs?JSON.stringify(pick.qs[0].opts||pick.qs[0].a||[]).replace(/"c\\d+",/g,''):'-'`));
  h.js(`answer('yes');0`);
  h.log('puis :',h.js(`pick&&pick.qs?pick.qs[0].q.slice(0,60)+' / '+(pick.qs[0].opts||[]).map(o=>o[1]).join(','):'-'`));
  h.js(`const e=Z('p1','library').find(x=>x.card.name==='Lightning Greaves');if(pick){answer([e.id]);}0`);await res();
  h.log('main :',h.js(`Z('p1','hand').map(e=>e.card.name).join(',')||'vide'`),'; marqueurs :',h.js(`S.perms.find(p=>p.uid==='${w}').counters['+1/+1']`),'; renommée :',h.js(`!!S.perms.find(p=>p.uid==='${w}').renowned`));
  h.js(`S.pending=[];pick=null;0`);
  await hit();await res();
  h.log('2e coup, choix :',h.js(`pick?pick.mode:'aucun'`),'; marqueurs :',h.js(`S.perms.find(p=>p.uid==='${w}').counters['+1/+1']`));
};
