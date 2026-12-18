// Takklemaggot : à la mort de la créature enchantée, son contrôleur choisit une créature à enchanter ; sinon retour comme enchantement sans Aura qui blesse ce joueur à chaque entretien (303.4f, 613).
module.exports=async(W,h)=>{
  const aura=()=>h.jsa(`const c=await dbCard('Takklemaggot');const p=addPerm(clone(c),'p1');p.attachedTo=window.__host;return p.uid`);
  const info=()=>h.js(`(()=>{const X=compute(S).X;const t=S.perms.find(q=>q.card.name==='Takklemaggot');if(!t)return 'au cimetière : '+Z('p1','graveyard').some(e=>e.card.name==='Takklemaggot');const o=X.objs[t.uid];return 'sur le champ de bataille, contrôleur '+o.controller+', Aura '+o.sub.includes('Aura')+', attachée à '+(o.attachedTo?X.objs[o.attachedTo]?.name+' ('+X.objs[o.attachedTo]?.controller+')':'rien')+', capacités '+o.abilities.filter(a=>a.kind==='triggered').length})()`);
  const kill=u=>{h.js(`{const X=compute(S).X;removePerm('${u}','gy',X);}0`);h.js(`applySBA();pushPending();0`);};
  const settle=()=>{let g=0;while(g++<6){if(h.js(`S.pending.length`))h.js(`pushPending();0`);if(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.log('  question :',q.q.slice(0,90),'| choix',(q.opts||[]).map(o=>o[1]).join(','));h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'yes')})`);continue;}if(h.js(`S.stack.length`)){h.js(`resolveTop();0`);continue;}break;}};
  // A : une autre créature existe
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';P_('p1').life=20;P_('p2').life=20;0`);
  const bears=await h.add('Grizzly Bears','battlefield','p2');h.js(`window.__host='${bears}';0`);
  await aura();const giant=await h.add('Hill Giant','battlefield','p1');await h.add('Llanowar Elves','battlefield','p2');
  kill(bears);settle();
  h.log('A (une créature légale) :',h.js(`S.perms.map(q=>q.card.name).join(',')`),'|',await info());
  // B : aucune créature
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];Z('p1','graveyard').length=0;Z('p2','graveyard').length=0;P_('p2').life=20;0`);
  const b2=await h.add('Grizzly Bears','battlefield','p2');h.js(`window.__host='${b2}';0`);
  await aura();
  kill(b2);settle();
  h.log('B (aucune créature) :',await info());
  h.js(`S.active='p1';enterStep('upkeep');pushPending();while(S.stack.length)resolveTop();0`);
  h.log('  entretien de p1 : PV p2',h.js(`P_('p2').life`),'PV p1',h.js(`P_('p1').life`));
  h.js(`S.active='p2';enterStep('upkeep');pushPending();while(S.stack.length)resolveTop();0`);
  h.log('  entretien de p2 : PV p2',h.js(`P_('p2').life`),'PV p1',h.js(`P_('p1').life`));
};
