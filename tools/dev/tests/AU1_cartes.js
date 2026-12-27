// Lot AU1 : Bound by Moonsilver (attaque, blocage, transformation), Boseiju (canalisation réduite), Booby Trap (choix, révélation, déclencheur).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};S.mpool={};pick=null;toast='';S.active='p1';S.phase='main1';for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];p.life=40;}render();0`);
  // Bound by Moonsilver
  reset();
  const wolf=await h.add('Village Ironsmith','battlefield','p2'),b=await h.jsa(`const c=clone(await dbCard('Bound by Moonsilver'));const p=addPerm(c,'p1');p.attachedTo='${wolf}';render();return p.uid;`),g=await h.add('Grizzly Bears'),food=await h.add('Sol Ring');
  h.log('transformation :',h.js(`String(cantTransform('${wolf}',compute(S).X))`));
  h.log('règles :',h.js(`rulesOf(compute(S).X,['cantAttackBlock']).filter(x=>inRule(x.r.affects,x.src,'${wolf}',compute(S).X,x.remembered)).length`));
  h.js(`openCheck(null,null,'ability','${b}',0);pick.sel={'0':['${g}']};render();0`);
  h.js(`const j=xCosts(pick).findIndex(e=>e.kind==='sac');pick.xs={...(pick.xs||{}),[j]:['${food}']};doStack();0`);
  h.log('pile :',h.js(`S.stack.length`),'| Sol Ring :',h.js(`S.perms.some(p=>p.uid==='${food}')?'en jeu':'sacrifié'`),'|',h.js(`toast`));
  if(h.js(`S.stack.length`))h.js(`resolveTop();0`);
  h.log('attachée à :',h.js(`compute(S).X.objs[S.perms.find(p=>p.uid==='${b}').attachedTo]?.name`),'| ours transformable :',h.js(`String(cantTransform('${g}',compute(S).X))`),'| loup :',h.js(`String(cantTransform('${wolf}',compute(S).X))`));
  h.log('2e activation :',h.js(`toast='';openCheck(null,null,'ability','${b}',0);const r=pick?JSON.stringify(timing(pick.card,'p1','ability',pick.act,'${b}')):toast;pick=null;String(r).slice(0,200)`));
  // Boseiju
  for(const leg of [0,1,2]){
    reset();
    for(let i=0;i<leg;i++)await h.add(['Isamaru, Hound of Konda','Thalia, Guardian of Thraben'][i]);
    const id=await h.add('Boseiju, Who Endures','hand'),sr=await h.add('Sol Ring','battlefield','p2');await h.add('Forest','library','p2');await h.add('Wastes','library','p2');
    h.log('canalisation, légendaires',leg,':',h.js(`const l=locate('${id}');openCheck(l.e.card,'p1','zact',null,0,'${id}');const c=costOf(pick);pick=null;c`));
    if(leg===1){
      h.js(`S.mpool={p1:['G']};const l=locate('${id}');openCheck(l.e.card,'p1','zact',null,0,'${id}');pick.sel={'0':['${sr}']};render();doStack();0`);
      h.log(' pile',h.js(`S.stack.length`),'| Boseiju',h.js(`locate('${id}')?.z||'cimetière'`),h.js(`toast`));
      h.js(`resolveTop();0`);
      h.log(' choix :',h.js(`pick&&pick.mode==='choice'?pick.qs[pick.i].opts.map(o=>o[1]).join('/'):'aucun'`));
      h.js(`if(pick)answer([pick.qs[pick.i].opts[0][0]]);0`);
      h.log(' p2 :',h.js(`S.perms.filter(p=>p.controller==='p2').map(p=>p.card.name).join(',')`));
    }
  }
  // Booby Trap
  reset();
  await h.jsa(`const c=clone(await dbCard('Booby Trap'));const p=addPerm(c,'p1');render();return p.uid;`);
  h.log('choix :',h.js(`if(!pick){const p=S.perms[0];enterWithChoices(p,compute(S).X);}pick?pick.qs.map(q=>q.key).join(','):'aucun'`));
  h.log('terrain de base refusé :',h.js(`String(nameAllowed('Forest',S.perms[0].card.etbNameFilter))`),'| autre :',h.js(`String(nameAllowed('Grizzly Bears',S.perms[0].card.etbNameFilter))`));
  h.js(`answer('p2');answer('Grizzly Bears');0`);
  const lib=async(n,pid)=>{h.js(`Z('${pid}','library').length=0`);await h.add(n,'library',pid);};
  await lib('Grizzly Bears','p1');h.js(`drawP('p1',1);0`);h.log('p1 pioche le nom : déclencheurs',h.js(`S.pending.length`));
  await lib('Hill Giant','p2');h.js(`drawP('p2',1);0`);h.log('p2 pioche un autre nom : déclencheurs',h.js(`S.pending.length`));
  await lib('Grizzly Bears','p2');h.js(`drawP('p2',1);0`);h.log('p2 pioche le nom : déclencheurs',h.js(`S.pending.length`));
  h.js(`pushPending();0`);for(let i=0;i<3&&h.js(`!!pick`);i++)h.js(`if(pick.mode==='choice'){const q=pick.qs[pick.i];answer(q.a[0][0]);}else doStack();0`);
  h.js(`if(S.stack.length)resolveTop();0`);
  h.log('Trap :',h.js(`S.perms.some(p=>p.card.name==='Booby Trap')?'en jeu':'sacrifié'`),'| vie p2',h.js(`P_('p2').life`),'| vie p1',h.js(`P_('p1').life`));
  h.log(h.js(`S.log.slice(-6).map(l=>typeof l==='string'?l:l.t||l.msg).filter(x=>/révèle/.test(x)).join(' / ')`));
  h.js(`const t=S.pending[0];if(t){if(typeof doPending==='function')doPending(t.uid);}0`);
};
