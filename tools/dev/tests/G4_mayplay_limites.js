// Permissions « une fois par tour » : Lurrus, Muldrotha (un par type), Serra Paragon, Zaffai, Demon, Maestros, Kess
module.exports=async(W,h)=>{
  const reset=()=>h.js(`/* un joueur qui a pioché à vide a perdu (704.5b, 104.2a) : on le remet en jeu */delete S.result;for(const p of S.players){p.lost=false;p.drewEmpty=false;}S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.loop=null;pick=null;S.active='p1';S.phase='main1';S.landsPlayed=0;S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};for(const p of S.players)for(const z in p.zones)p.zones[z]=[];0`);
  const run=()=>h.js(`let g=0;while((S.pending.length||S.stack.length||pick)&&g++<30){if(pick){const q=pick.qs?.[pick.i];if(!q){pick=null;continue;}const o=(q.opts||q.a||[]).map(x=>x[0]);answer(q.pickN?[o[0]]:o[0]);}else if(S.pending.length)pushPending();else resolveTop();}0`);
  const can=(id,z='graveyard')=>h.js(`(()=>{R.X=compute(S).X;const l=locate('${id}');const r=l&&permission(l.e.card,'${id}','${z}','p1');return r?'oui':'non'})()`);
  const play=(id,mode='cast',pre='')=>h.js(`R.X=compute(S).X;{const l=locate('${id}');openCheck(l.e.card,'p1','${mode}',null,null,'${id}');${pre};render();doStack();}0`);
  const gy=(n)=>h.add(n,'graveyard','p1');
  const perm=(n)=>h.add(n,'battlefield','p1');

  reset();await perm('Lurrus of the Dream-Den');
  const a=await gy('Grizzly Bears'),b=await gy('Elvish Mystic');
  h.log('Lurrus avant',can(a),can(b));play(a);run();h.log('Lurrus après un sort',can(b));
  h.js(`S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};0`);h.log('Lurrus tour suivant',can(b));

  reset();await perm('Muldrotha, the Gravetide');
  const sr=await gy('Sol Ring'),gb=await gy('Grizzly Bears'),em=await gy('Elvish Mystic'),fo=await gy('Forest'),mc=await gy('Ornithopter'),ms=await gy('Memnite');
  play(sr);run();h.log('Muldrotha : artefact lancé, créature',can(gb),'artefact-créature',can(mc));
  play(gb);run();h.log('Muldrotha : créature lancée, autre créature',can(em),'artefact-créature',can(mc),'terrain',can(fo));
  play(fo,'land');run();const f2=await gy('Island');h.log('Muldrotha : terrain joué, second terrain',can(f2));

  reset();await perm('Muldrotha, the Gravetide');
  const o=await gy('Ornithopter'),g2=await gy('Grizzly Bears'),s2=await gy('Sol Ring');
  play(o,'cast',`S.ts.permPref={'${o}':permission(l.e.card,'${o}','graveyard','p1').alts.find(x=>/artefact/.test(x.why)).onceKey}`);run();
  h.log('Ornithopter en emplacement artefact : créature',can(g2),'artefact',can(s2));

  reset();await perm('Serra Paragon');
  const f=await gy('Forest'),s=await gy('Grizzly Bears');
  play(f,'land');run();h.log('Serra : terrain joué, sort',can(s));
  h.js(`S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};S.landsPlayed=0;0`);
  const s3=await gy('Elvish Mystic'),f3=await gy('Island');play(s,'cast');run();
  h.log('Serra : sort lancé, autre sort',can(s3),'terrain',can(f3));
  const ab=()=>h.js(`compute(S).X&&(()=>{const X=compute(S).X;return S.perms.filter(p=>p.card.name==='Grizzly Bears').map(p=>X.objs[p.uid].abilities.filter(x=>/exile it and you gain 2/.test(x.text||'')).length).join()})()`);
  h.log('Serra : capacité sur la créature',ab());

  reset();await perm('Serra Paragon');await h.add('Elvish Mystic','hand','p1');
  const hb=await h.add('Grizzly Bears','hand','p1');play(hb);run();h.log('Serra : sort de la main sans capacité',ab(),can(await gy('Memnite')));

  reset();await perm('Zaffai and the Tempests');
  const z1=await h.add('Shock','hand','p1'),z2=await h.add('Divination','hand','p1');
  const ways=(id)=>h.js(`(()=>{R.X=compute(S).X;const l=locate('${id}');return waysFor({card:l.e.card,from:'${id}',fromZone:'hand',player:'p1',kind:'cast'}).filter(x=>x.w.alt).length})()`);
  h.log('Zaffai : coût gratuit offert',ways(z1));
  play(z2,'cast',`pick.way=-10;pick.wayObj=waysFor(pick)[0].w`);run();h.log('Zaffai : après usage',ways(z1));

  reset();await perm('Kess, Dissident Mage');
  const k1=await gy('Divination'),k2=await gy('Shock');for(let i=0;i<3;i++)await h.add('Forest','library','p1');
  play(k1);run();h.log('Kess : second',can(k2),'exilé',h.js(`Z('p1','exile').map(e=>e.card.name).join()`));

  reset();await perm('Maestros Ascendancy');await perm('Grizzly Bears');
  const m=await gy('Divination');h.log('Maestros : sacrifice exigé',h.js(`(()=>{R.X=compute(S).X;const l=locate('${m}');openCheck(l.e.card,'p1','cast',null,null,'${m}');const r=xCosts(pick).filter(x=>x.kind==='sac').length;pick=null;return r})()`));

  reset();const ag=await perm('Arcade Gannon');const hu=await gy('Sol Ring');
  h.log('Arcade sans compteur',can(hu));h.js(`S.perms.find(p=>p.uid==='${ag}').counters={quest:1};0`);h.log('Arcade 1 compteur',can(hu));
};
const base_=module.exports;
module.exports=async(W,h)=>{
  await base_(W,h);
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.loop=null;pick=null;S.active='p1';S.phase='main1';S.landsPlayed=0;S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};for(const p of S.players)for(const z in p.zones)p.zones[z]=[];0`);
  const run=()=>h.js(`let g=0;while((S.pending.length||S.stack.length)&&g++<30){if(S.pending.length)pushPending();else resolveTop();}0`);
  const dies=()=>h.js(`(()=>{const X=compute(S).X;return S.perms.filter(p=>p.uid!==S.perms[0].uid).map(p=>p.card.name+':'+X.objs[p.uid].abilities.filter(a=>/exile it|leave the battlefield/i.test(a.text||'')).length).join()})()`);
  for(const [src,c,mode] of [['Serra Paragon','Grizzly Bears','cast'],['Serra Paragon','Forest','land'],['The Eighth Doctor','Sol Ring','cast'],['Rivaz of the Claw','Shivan Dragon','cast']]){
    reset();await h.add(src,'battlefield','p1');const id=await h.add(c,'graveyard','p1');
    h.js(`R.X=compute(S).X;{const l=locate('${id}');openCheck(l.e.card,'p1','${mode}',null,null,'${id}');render();doStack();}0`);run();
    h.log(src,'->',dies());
  }
};
