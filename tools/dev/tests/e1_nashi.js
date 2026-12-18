// Nashi : exil du dessus de chaque bibliothèque, jouer UNE de ces cartes jusqu'à la fin du tour, sort payé en PV égaux à sa valeur de mana (118.9, 611.2b).
module.exports=async(W,h)=>{
  const life=p=>h.js(`P_('${p}').life`);
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';S.turn=3;S.landsPlayed=0;for(const p of S.players){p.life=20;p.zones.library=[];p.zones.exile=[];p.zones.graveyard=[];p.zones.hand=[]}0`);
  const hit=async()=>{const n=await h.add("Nashi, Moon Sage's Scion",'battlefield','p1');h.js(`{const X=compute(S).X;dmgBatch={};dealDmg(srcOfObj(X.objs['${n}']),'P:p2',3,true,X);flushBatch(X);}pushPending();resolveTop();0`);};
  const perm=(name,pid)=>h.js(`(()=>{const e=Z('${pid}','exile').find(x=>x.card.name===${JSON.stringify(name)});if(!e)return 'absente';const p=permission(e.card,e.id,'exile','p1');return p?('oui'+(p.lifeMv?' (PV)':'')):'non'})()`);
  // 1) sort : payé en PV, le reste de l'effet prend fin
  reset();
  await h.add('Lightning Bolt','library','p2');await h.add('Mountain','library','p1');await h.add('Grizzly Bears','library','p1');
  await h.add('Counterspell','library','p2');
  await hit();
  h.log('exil : p1',h.js(`Z('p1','exile').map(e=>e.card.name).join(',')`),'p2',h.js(`Z('p2','exile').map(e=>e.card.name).join(',')`));
  h.log('permissions : Ours',perm('Grizzly Bears','p1'),'Contresort',perm('Counterspell','p2'));
  const id=h.js(`Z('p2','exile').find(x=>x.card.name==='Counterspell')?.id||Z('p1','exile')[0].id`);
  h.js(`{const e=Z('p1','exile').find(x=>x.card.name==='Grizzly Bears');openCheck(e.card,'p1','cast',null,null,e.id);}0`);
  h.log('coût affiché :',h.js(`typeof costOf==='function'?String(costOf(pick)):'?'`),'PV avant',life('p1'));
  h.js(`doStack();0`);
  h.log('après lancement : PV p1',life('p1'),'pile',h.js(`S.stack.length`));
  h.log('autre carte encore jouable :',perm('Counterspell','p2'));
  // 2) terrain : jouer le terrain met fin à l'effet, sans payer de PV
  reset();
  await h.add('Mountain','library','p1');await h.add('Grizzly Bears','library','p2');
  await hit();
  h.log('permissions : Montagne',perm('Mountain','p1'),'Ours',perm('Grizzly Bears','p2'));
  h.js(`{const e=Z('p1','exile').find(x=>x.card.name==='Mountain');openCheck(e.card,'p1','land',null,null,e.id);doStack();}0`);
  h.log('terrain joué : PV',life('p1'),'sur le champ',h.js(`S.perms.filter(q=>q.card.name==='Mountain').length`));
  h.log('autre carte encore jouable :',perm('Grizzly Bears','p2'));
};
