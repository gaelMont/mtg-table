// Acererak : revient en main et descend au donjon tant que la Tombe de l'Annihilation n'est pas terminée (603.4, 309.7). Abomination of Llanowar : F/E = Elfes contrôlés + cartes d'Elfe au cimetière.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});S.active='p1';S.phase='main1';0`);
  const cond=d=>h.js(`P_('p1').dungeonsDone=${JSON.stringify(d)};cond({not:{completedDungeon:'Tomb of Annihilation'}},compute(S).X,{controller:'p1'})`);
  h.log('aucun donjon :',cond([]),'; autre donjon :',cond(['Lost Mine of Phandelver']),'; Tombe terminée :',cond(['Tomb of Annihilation']));
  for(const done of [[],['Tomb of Annihilation']]){
    h.js(`S.perms=[];S.stack=[];S.pending=[];Z('p1','hand').length=0;P_('p1').dungeonsDone=${JSON.stringify(done)};P_('p1').dungeon=null;0`);
    const a=await h.add('Acererak the Archlich','battlefield','p1');
    h.js(`emit({type:'etb',uid:'${a}'});if(S.pending.length)pushPending();0`);
    const n=h.js(`S.stack.length`);
    if(n)h.js(`resolveTop();0`);
    for(let g=0;g<4&&h.js(`!!pick&&pick.mode==='choice'`);g++){h.js(`answer(pick.qs[pick.i].opts?pick.qs[pick.i].opts[0][0]:true)`);}
    h.log('terminée',done.length,': déclenchements',n,'; champ',h.js(`S.perms.length`),'; main',h.js(`Z('p1','hand').length`),'; donjon',h.js(`P_('p1').dungeon?'oui':(pick?'choix':'non')`));
    h.js(`pick=null;0`);
  }
  h.js(`S.perms=[];S.stack=[];S.pending=[];0`);
  const ab=await h.add('Abomination of Llanowar','battlefield','p1');
  const pt=()=>h.js(`(()=>{const o=compute(S).X.objs['${ab}'];return o.p+'/'+o.t})()`);
  h.log('Abomination seule',pt());
  await h.add('Llanowar Elves','battlefield','p1');await h.add('Llanowar Elves','graveyard','p1');await h.add('Grizzly Bears','graveyard','p1');await h.add('Llanowar Elves','graveyard','p2');await h.add('Llanowar Elves','battlefield','p2');
  h.log(h.js(`S.perms.map(p=>p.controller+':'+p.card.name).join(', ')+' | '+['p1','p2'].map(p=>p+' cim '+Z(p,'graveyard').map(e=>e.card.name).join('+')).join(' ; ')`));
  h.log('avec 1 Elfe contrôlé et 1 au cimetière',pt());
};
