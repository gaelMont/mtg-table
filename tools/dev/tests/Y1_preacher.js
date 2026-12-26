// Preacher : l'adversaire désigné choisit (contrôle tant que Preacher reste engagé) ; Price of Glory ; Pride Sovereign ; Portal Mage.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];0`);
  h.js(`S.players.push({id:'p3',name:'J3',life:40,zones:{hand:[],library:freshLib(),graveyard:[],exile:[]}});0`);
  const P=await h.add('Preacher'),b2=await h.add('Grizzly Bears','battlefield','p2'),b3=await h.add('Hill Giant','battlefield','p3');
  h.js(`S.active='p1';S.phase='main1';S.turn=5;for(const p of S.perms)p.enteredTurn=1;render();0`);
  const c=h.js(`const c=S.perms.find(q=>q.uid==='${P}').card;JSON.stringify([c.activations[0].targetBy,c.cov])`);
  h.log('carte',c);
  const u=h.js(`const a=S.perms.find(q=>q.uid==='${P}').card.activations[0];const u=unitOf(a);const X=compute(S).X;JSON.stringify([u.targetBy,candidates(u.tfilter,X).map(o=>o.name).sort(),candidates({...u.tfilter,ctlIs:'p3'},X).map(o=>o.name)])`);
  h.log('cibles',u);
};
const prev=module.exports;
module.exports=async(W,h)=>{await prev(W,h);
  h.js(`S.perms=[];S.stack=[];S.pending=[];0`);
  const P=await h.add('Preacher'),b2=await h.add('Grizzly Bears','battlefield','p2'),b3=await h.add('Hill Giant','battlefield','p3');
  h.js(`for(const p of S.perms)p.enteredTurn=1;render();0`);
  const act=sel=>h.js(`openCheck(null,null,'ability','${P}',0);pick.oppSel={0:'p3'};pick.sel[0]=['${sel}'];render();const v=pick.valid;v`);
  h.log('créature hors adversaire désigné : légal',act(b2));
  h.log('créature de l\'adversaire désigné : légal',act(b3));
  h.js(`doStack();0`);
  const ctl=()=>h.js(`compute(S).X.objs['${b3}'].controller`);
  h.js(`compute(S);pushPending();resolveTop();render();0`);
  h.log('après résolution',ctl(),h.js(`S.perms.find(q=>q.uid==='${P}').tapped`));
  h.js(`S.perms.find(q=>q.uid==='${P}').tapped=false;sbas(compute(S).X);render();0`);
  h.log('Preacher dégagé',ctl());
  // dégagé puis réengagé avant la résolution : aucun effet (611.2b)
  h.js(`S.perms.find(q=>q.uid==='${P}').tapped=false;sbas(compute(S).X);render();0`);act(b3);h.js(`doStack();S.perms.find(q=>q.uid==='${P}').tapped=false;sbas(compute(S).X);S.perms.find(q=>q.uid==='${P}').tapped=true;render();resolveTop();render();0`);
  h.log('dégagé puis réengagé avant résolution',ctl());

  // Price of Glory
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';0`);
  await h.add('Price of Glory');
  const f1=await h.add('Forest','battlefield','p1'),f2=await h.add('Forest','battlefield','p2');
  h.js(`render();emit({type:'tapped',uid:'${f1}',forMana:true},compute(S).X);0`);
  h.log('terrain du joueur actif : déclenchements',h.js(`S.pending.length`));
  h.js(`emit({type:'tapped',uid:'${f2}',forMana:true},compute(S).X);pushPending();resolveTop();render();0`);
  h.log('terrain d\'un autre joueur détruit',h.js(`!S.perms.some(q=>q.uid==='${f2}')`),'le sien reste',h.js(`S.perms.some(q=>q.uid==='${f1}')`));

  // Pride Sovereign
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.phase='main1';0`);
  const L=await h.add('Pride Sovereign');await h.add('Plains','battlefield','p1');
  h.js(`for(const p of S.perms)p.enteredTurn=1;render();openCheck(null,null,'ability','${L}',0);render();0`);
  h.log('Pride Sovereign légal',h.js(`pick.valid`));
  h.js(`doStack();resolveTop();render();0`);
  h.log('jetons',h.js(`S.perms.filter(p=>p.card.token).length`),'force',h.js(`compute(S).X.objs['${L}'].p`),'épuisé',h.js(`!!S.perms.find(q=>q.uid==='${L}').noUntapNext`));

  // Portal Mage
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p2';S.phase='attack';S.combat=null;ensureCombat();0`);
  const a=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`S.combat.attackers['${a}']='p1';S.pending=[];0`);
  const M=await h.add('Portal Mage','battlefield','p1');
  h.js(`emit({type:'etb',uid:'${M}'},compute(S).X);0`);
  h.log('Portal Mage : déclenché en étape des attaquants',h.js(`S.pending.length`));
  h.js(`S.pending=[];S.phase='main1';emit({type:'etb',uid:'${M}'},compute(S).X);0`);
  h.log('hors de cette étape',h.js(`S.pending.length`));
};
