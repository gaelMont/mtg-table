// Relecture d'oracles (suspects) : Flash of Insight (flashback, X = cartes bleues exilées), Gandalf (tap/untap facultatif), Gaea's Touch.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';for(const p of S.players)for(const z of ['hand','graveyard','exile','library'])p[z]=[];0`);
  const f=await h.add('Flash of Insight','graveyard','p1');
  for(let i=0;i<3;i++)await h.add('Island','battlefield','p1');
  const bl=[];for(let i=0;i<2;i++)bl.push(await h.add('Counterspell','graveyard','p1'));
  await h.add('Shock','graveyard','p1');
  for(const n of ['Forest','Plains','Swamp','Mountain'])await h.add(n,'library','p1');
  h.js(`openCheck(locate('${f}').e.card,'p1','cast',null,null,'${f}');0`);
  h.js(`pick.x=2;render();0`);h.log('coût :',h.js(`costOf(pick)`),'| mana exigé avec X=2 (flashback {1}{U})');
  h.js(`pick.xs={0:${JSON.stringify(bl)}};render();0`);h.log('valide :',h.js(`pick.valid?'oui':'non'`));
  h.js(`doStack();resolveTop();0`);
  h.log('exil bleu :',h.js(`Z('p1','exile').filter(e=>e.card.name==='Counterspell').length`));
  h.log('question :',h.js(`pick?.qs?.map(q=>q.q).join(' ; ')||'aucune'`).slice(0,160));
  // Jhoira : X compte les marqueurs posés par la même capacité (608.2c)
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;for(const p of S.players)for(const z of ['hand','graveyard','exile'])p[z]=[];0`);
  const j=await h.add('Jhoira, Ageless Innovator','battlefield','p1');await h.add('Mind Stone','hand','p1');await h.add('Gilded Lotus','hand','p1');
  h.js(`S.perms[0].sick=false;openCheck(null,null,'ability','${j}',0);doStack();resolveTop();0`);
  h.log('Jhoira, choix :',h.js(`pick?.qs?.map(q=>q.opts.map(o=>o[1]).join('/')).join(';')||'aucun'`));
  // Gaea's Touch : capacité de mana sans engagement, en sacrifiant
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;0`);
  const g=await h.add("Gaea's Touch",'battlefield','p1');h.js(`render();0`);
  h.log('Gaea, mana :',h.js(`manaAbs(R.X.objs['${g}']).map(x=>x.a.text).join(' / ')`));
  h.js(`doManaAb('${g}',manaAbs(R.X.objs['${g}'])[0].i);0`);
  h.log('réserve',h.js(`poolText('p1')`),'| au cimetière',h.js(`Z('p1','graveyard').filter(e=>e.card.name==="Gaea's Touch").length`));
  // Gandalf : un mode choisi ne peut plus l'être (700.2)
  const ga=await h.add('Gandalf the Grey','battlefield','p1');h.js(`render();0`);
  h.log('Gandalf, modes uniques :',h.js(`String(modeOnce(S.perms.find(p=>p.uid==='${ga}')))`));
};


