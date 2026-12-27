// Krovikan Vampire (créatures blessées puis mortes, contrôle perdu) et Kraven's Last Hunt (chapitre I réflexif).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.delayed=[];S.combat=null;pick=null;atkSel={};S.ts={spells:{}};S.active='p1';S.phase='main2';S.players.forEach(p=>{p.life=40;for(const z of ['hand','graveyard','exile','library'])Z(p.id,z).length=0});render();0`);
  const run=()=>h.js(`pushPending();for(let k=0;k<6&&(S.stack.length||S.pending.length);k++){pushPending();if(pick)break;resolveTop()}0`);
  const bf=()=>h.js(`S.perms.map(p=>p.card.name+'/'+p.controller).join()`);
  reset();const v=await h.add('Krovikan Vampire');const b=await h.add('Grizzly Bears','battlefield','p2');const b2=await h.add('Hill Giant','battlefield','p2');
  h.js(`const X=compute(S).X;const src={...X.objs['${v}'],uid:'${v}'};dealDmg(src,'${b}',3,false,X);removePerm('${b}','gy',compute(S).X);removePerm('${b2}','gy',compute(S).X);0`);
  h.js(`enterStep('end');0`);run();
  h.log('étape de fin :',bf());
  h.js(`const p=S.perms.find(x=>x.card.name==='Grizzly Bears');p.tapped=true;p.tapped=false;emit({type:'untapped',uid:'${v}'});0`);run();
  h.log('après dégagement :',bf());
  h.js(`removePerm('${v}','gy',compute(S).X);emit({type:'noop'});0`);h.js(`sbas(compute(S).X);0`);run();
  h.log('vampire parti :',bf()||'rien');
  reset();await h.add("Krovikan Vampire");h.js(`enterStep('end');0`);h.log('rien de mort, en attente :',h.js(`S.pending.length`));
  reset();for(const n of ['Forest','Hill Giant','Forest','Forest','Forest'])await h.add(n,'library','p1');await h.add('Grizzly Bears','graveyard','p1');
  const t=await h.add('Colossal Dreadmaw','battlefield','p2');
  const k=await h.add("Kraven's Last Hunt",'hand','p1');
  h.js(`const e=takeCard('${k}');const m=moveEntry(e,'battlefield','p1');poserMarqueurs(S.perms.find(p=>p.uid===m.uid),'lore',1,'p1');0`);
  h.js(`pushPending();0`);h.log('pick',h.js(`pick?pick.mode:'aucun'`),'pile',h.js(`S.stack.length`));
  h.js(`resolveTop();pushPending();0`);
  h.log('après meule :',h.js(`Z('p1','graveyard').length`),'pile',h.js(`S.stack.length`),'pick',h.js(`pick?pick.mode:'aucun'`));
  h.js(`if(S.stack.length&&!pick)resolveTop();0`);
  h.log('blessures sur Dreadmaw :',h.js(`(S.perms.find(p=>p.uid==='${t}')||{}).damage`));
};
