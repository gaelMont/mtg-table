// Blood on the Snow : détruit les créatures, puis retour obligatoire d'une carte de VM <= mana {S} dépensé (choisie à la résolution, 608.2c).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];pick=null;S.active='p1';S.phase='main1';0`);
  const run=async snow=>{
    h.js(`S.perms=[];for(const z of ['graveyard','hand'])P_('p1').zones[z]=[];0`);
    await h.add('Grizzly Bears','battlefield','p1');
    await h.add('Hill Giant','graveyard','p1');await h.add('Jace Beleren','graveyard','p1');await h.add('Walking Ballista','graveyard','p1');await h.add('Sol Ring','graveyard','p1');
    await h.jsa(`const c=clone(await dbCard('Blood on the Snow'));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',perm:null,units:[{...unitOf(c.spell.modes[0],''),targets:[]}],params:{},forced:false,snowSpentN:${snow}});resolveTop();return 1`);
    h.log('mana {S}',snow,'choix :',h.js(`pick&&pick.qs?pick.qs[0].opts.map(x=>x[1]).sort().join(' | '):'aucune question'`));
    h.js(`if(pick){const q=pick.qs[0];const o=q.opts.find(x=>/Jace|Bears/.test(x[1]))||q.opts[0];answer(q.pickN?[o[0]]:o[0]);}0`);
    h.log('  en jeu',h.js(`S.perms.map(p=>p.card.name).sort().join(', ')||'rien'`));
  };
  await run(3);await run(2);await run(0);
};
