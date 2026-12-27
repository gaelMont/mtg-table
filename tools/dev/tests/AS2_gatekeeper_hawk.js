// Cemetery Gatekeeper (type partagé, « si » 603.4), Catastrophe (choix à la résolution), Cartographer's Hawk (plus de terrains, renvoi puis Plaine).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.loop=null;pick=null;S.active='p1';S.phase='main1';S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};for(const p of S.players){p.life=20;for(const z in p.zones)p.zones[z]=[];}render();0`);
  const run=()=>h.js(`let g=0;while((S.pending.length||S.stack.length||pick)&&g++<20){if(pick){const q=pick.qs[pick.i];const o=(q.opts||q.a||[]).map(x=>x[0]).filter(x=>x!=='__nosearch');answer(q.pickN?[o[0]]:o[0]);}else if(S.pending.length)pushPending();else resolveTop();}render();0`);
  const life=()=>h.js(`S.players.map(p=>p.life).slice(0,2).join('/')`);
  const play=async(n,p,ev)=>{await h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));emit({type:'${ev}',card:c,player:'${p}',n:1});return 0`);run();};
  reset();await h.add('Grizzly Bears','graveyard','p2');
  const g=await h.add('Cemetery Gatekeeper','battlefield','p1');h.js(`emit({type:'etb',uid:'${g}',player:'p1'});0`);run();
  h.log('exil lié',h.js(`Z('p2','exile').map(e=>e.card.name+' '+(e.exiledWith==='${g}')).join()`));
  for(const [n,p,e] of [['Forest','p2','landPlayed'],['Shock','p2','cast'],['Elvish Mystic','p2','cast'],['Dryad Arbor','p1','landPlayed']]){await play(n,p,e);h.log(n,p,'PV',life());}
  // « si » revérifié à la résolution : la carte quitte l'exil capacité sur la pile
  await h.jsa(`const c=clone(await dbCard('Elvish Mystic'));emit({type:'cast',card:c,player:'p2',n:1});return 0`);
  h.js(`pushPending();const e=Z('p2','exile')[0];takeCard(e.id);0`);run();h.log('carte partie avant résolution, PV',life());
  for(const i of [0,1]){reset();await h.add('Plains','battlefield','p1');await h.add('Grizzly Bears','battlefield','p2');const a=await h.add('Dryad Arbor','battlefield','p2');
    h.js(`S.perms.find(p=>p.uid==='${a}').regen=1;render();0`);
    await h.jsa(`const c=clone(await dbCard('Catastrophe'));const so={uid:'sp',kind:'spell',name:c.name,controller:'p1',srcUid:null,src:{name:c.name,controller:'p1',colors:c.colors,types:c.types,kws:[]},params:{},ev:{}};runActions(c.spell.actions,so,compute(S).X,[],{'gc:':'${i}','gc:0':'${i}'},'t');render();return 0`);
    h.log('Catastrophe',i,':',h.js(`S.perms.map(p=>p.card.name).sort().join(', ')`));}
  for(const [lands,leave,tk] of [[2,false],[1,false],[2,true],[2,false,true]]){reset();
    await h.add('Plains','battlefield','p1');for(let i=0;i<lands;i++)await h.add('Forest','battlefield','p2');
    await h.add('Plains','library','p1');await h.add('Island','library','p1');
    const k=await h.add("Cartographer's Hawk",'battlefield','p1');if(tk)h.js(`const p=S.perms.find(x=>x.uid==='${k}');p.card={...p.card,token:true};render();0`);
    h.js(`emit({type:'combatDamagePlayer',uid:'${k}',player:'p2',n:2},compute(S).X);0`);
    if(leave)h.js(`pushPending();removePerm('${k}','gy',compute(S).X);0`);run();
    h.log('terrains adv',lands,leave?'(parti)':'',tk?'(jeton)':'','| bf',h.js(`S.perms.filter(p=>p.controller==='p1').map(p=>p.card.name+(p.tapped?' (engagé)':'')).sort().join(', ')`),'| main',h.js(`Z('p1','hand').map(e=>e.card.name).join()||'-'`),'| cim',h.js(`Z('p1','graveyard').length`));}
};
