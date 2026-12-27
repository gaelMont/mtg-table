// Wizard's Rockets ({X} payé, couleurs au choix), Withering Wisps (limite = marais neigeux contrôlés), Witherbloom (affinité pour les créatures).
const reset=h=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.effects=[];S.emblems=[];pick=null;S.manaChoice=null;S.active='p1';S.phase='main1';['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0;const P=poolOf(p);for(const k in P)delete P[k];});0`);
module.exports=async(W,h)=>{
  reset(h);
  const r=await h.add("Wizard's Rockets",'battlefield','p1');await h.add('Island','library','p1');
  h.log('Rockets arrivent engagées (614.1c) :',h.js(`S.perms.find(p=>p.uid==='${r}').tapped`));
  await h.add('Island','battlefield','p2');h.js(`S.perms.find(p=>p.uid==='${r}').tapped=false;poolAdd('p1','C','',3);R.X=compute(S).X;doManaAb('${r}',R.X.objs['${r}'].abilities.findIndex(a=>a.kind==='mana'));0`);
  h.log('X max proposé :',h.js(`pick&&pick.max`));
  h.js(`const pk=pick;pick=null;doManaAb(pk.u,pk.i,pk.picks,{x:2});0`);
  for(const c of ['U','R']){if(h.js(`!!S.manaChoice`))h.js(`const m=S.manaChoice;m.picks[m.picks.filter(x=>x).length]='${c}';doManaAb(m.u,m.i,m.picks,m.paid||undefined);0`);}
  h.log('réserve :',h.js(`JSON.stringify(Object.entries(poolOf('p1')).filter(e=>e[1]).map(e=>e[0].split('|')[0]+':'+e[1]).sort())`),'; sacrifié :',h.js(`!S.perms.some(p=>p.uid==='${r}')`),'; déclenchements :',h.js(`S.pending.length+S.stack.length`));
  // Withering Wisps
  reset(h);
  const w=await h.add('Withering Wisps','battlefield','p1');const act=()=>h.js(`(()=>{R.X=compute(S).X;const L=[];const p=S.perms.find(p=>p.uid==='${w}');return actRestr(p.card.activations[0],'${w}','p1',L)})()`);
  h.log('sans marais neigeux :',act());
  await h.add('Snow-Covered Swamp','battlefield','p1');await h.add('Swamp','battlefield','p1');await h.add('Snow-Covered Island','battlefield','p1');await h.add('Snow-Covered Swamp','battlefield','p2');
  const go=()=>h.js(`poolAdd('p1','B','',1);R.X=compute(S).X;pick=null;openCheck(null,null,'ability','${w}',0);render();doStack();const n=S.stack.length;if(n)resolveTop();render();n`);
  h.log('1 marais neigeux à moi : autorisé :',act(),'; mis sur la pile :',go(),'; PV :',h.js(`P_('p1').life+'/'+P_('p2').life`));
  h.log('déjà activée une fois : autorisé :',act());
  await h.add('Snow-Covered Swamp','battlefield','p1');
  h.log('2e marais neigeux : autorisé :',act(),'; mis sur la pile :',go(),'; puis :',act());
  h.js(`S.turn++;0`);h.log('tour suivant : autorisé :',act());
  // Witherbloom
  reset(h);
  const cost=async n=>{const id=await h.add(n,'hand','p1');h.js(`pick=null;openCheck(Z('p1','hand').find(x=>x.id==='${id}').card,'p1','cast',null,null,'${id}');0`);const c=h.js(`costOf(pick)`);h.js(`pick=null;Z('p1','hand').length=0;0`);return c;};
  await h.add('Grizzly Bears','battlefield','p1');await h.add('Grizzly Bears','battlefield','p1');await h.add('Grizzly Bears','battlefield','p2');
  h.log('2 ours : Witherbloom en main :',await cost('Witherbloom, the Balancer'),'; Divination :',await cost('Divination'));
  await h.add('Witherbloom, the Balancer','battlefield','p1');
  h.log('Witherbloom en jeu : Divination :',await cost('Divination'),'; Murder :',await cost('Murder'),'; Ours (créature) :',await cost('Grizzly Bears'));
};
