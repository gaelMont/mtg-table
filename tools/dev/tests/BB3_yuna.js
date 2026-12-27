// Yuna, Grand Summoner : capacité de mana avec différé « prochaine créature » (603.7), marqueurs hérités d'un permanent mort.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p.id,z).length=0})`);
  const y=await h.add('Yuna, Grand Summoner');
  h.js(`S.perms.forEach(p=>{p.enteredTurn=-1;p.sick=false});render();const i=R.X.objs['${y}'].abilities.findIndex(a=>a.kind==='mana');doManaAb('${y}',i,['G']);if(S.manaChoice){doManaAb('${y}',i,['G'])}render()`);
  h.log('différées',h.js(`S.delayed.length`),'engagée',h.js(`!!S.perms.find(p=>p.uid==='${y}').tapped`));
  for(const n of ['Grizzly Bears','Grizzly Bears']){
    await h.add('Forest');await h.add('Forest');const id=await h.add(n,'hand');
    h.js(`const e=Z('p1','hand').find(x=>x.id==='${id}');emit({type:'cast',player:'p1',card:e.card,stackUid:'sx'},compute(S).X)`);
    h.log('déclenchées',h.js(`S.pending.length`),'différées restantes',h.js(`S.delayed.length`));
    h.js(`Z('p1','hand').length=0;S.pending=[];0`);
  }
  // vrai lancement : la créature arrive avec deux marqueurs
  h.js(`S.perms.find(p=>p.uid==='${y}').tapped=false;render();const i=R.X.objs['${y}'].abilities.findIndex(a=>a.kind==='mana');doManaAb('${y}',i,['G']);render()`);
  await h.add('Forest');await h.add('Forest');const gb=await h.add('Grizzly Bears','hand');
  h.js(`const e=Z('p1','hand').find(x=>x.id==='${gb}');R=compute(S);openCheck(e.card,'p1','cast',null,null,e.id);doStack();render()`);
  h.log('pile',h.js(`JSON.stringify([S.stack.map(x=>x.name),pick&&pick.mode,toast])`));
  h.js(`pushPending();let g=0;while(S.stack.length&&g++<4)resolveTop({});render()`);
  h.log('arrivée',h.js(`JSON.stringify(S.perms.filter(p=>p.card.name==='Grizzly Bears').map(p=>p.counters))`));
  // mort d'un permanent avec marqueurs de plusieurs sortes : tous comptent (ruling du 2025-06-06)
  h.js(`S.pending=[];const p=S.perms.find(p=>p.card.name==='Grizzly Bears');p.counters={'p1p1':2,'charge':1};removePerm(p.uid,'gy',compute(S).X);pushPending();render()`);
  h.log('pile',h.js(`S.stack.length`));
  h.js(`const t=S.stack[S.stack.length-1];if(t&&!t.units[0].targets.length)t.units[0].targets=['${y}'];resolveTop({['may:'+(t&&t.uid)]:'yes'});render()`);


  h.log('Yuna',h.js(`JSON.stringify([S.perms.find(p=>p.uid==='${y}').counters,compute(S).X.objs['${y}'].p,compute(S).X.objs['${y}'].t])`),h.js(`pick?pick.mode:''`));
};
