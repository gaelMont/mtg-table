// Inkshield et Hostility : blessures prévenues, un jeton par blessure prévenue (615.1)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='combat';P_('p1').life=20;P_('p2').life=20;0`);
  const drain=()=>h.js(`let g=0;while((S.pending.length||S.stack.length)&&g++<9){if(S.pending.length)pushPending();else resolveTop();}0`);
  const info=()=>h.js(`'PV '+P_('p1').life+'/'+P_('p2').life+' | jetons p1: '+S.perms.filter(p=>p.card.token&&p.controller==='p1').map(p=>p.card.name).sort().join(',')+' | p2: '+S.perms.filter(p=>p.card.token&&p.controller==='p2').map(p=>p.card.name).sort().join(',')`);
  const hit=(ctl,to,n,combat,spell)=>{h.js(`{const X=compute(S).X;dmgBatch={};const s={controller:'${ctl}',colors:['R'],types:${spell?"['Instant']":"['Creature']"},sub:[],name:'Source',uid:null,kws:[]${spell?',isSpell:1':''}};dealDmg(s,'P:${to}',${n},${combat},X);flushBatch(X);}0`);drain();};
  // Inkshield : lancé par p1, protège contre les blessures de combat seulement
  const ink=await h.add('Inkshield','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Inkshield');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
  hit('p2','p1',3,true,false);h.log('Inkshield, 3 blessures de combat à p1',await info());
  hit('p2','p1',2,false,false);h.log('2 blessures hors combat à p1',await info());
  hit('p1','p2',2,true,false);h.log('combat à p2 (non protégé)',await info());
  h.js(`S.perms=[];0`);
  // Hostility de p1
  await h.add('Hostility','battlefield','p1');
  hit('p1','p2',4,false,true);h.log('Hostility, sort de p1, 4 à p2',await info());
  hit('p1','p2',2,false,false);h.log('créature de p1, 2 à p2',await info());
  hit('p2','p1',2,false,true);h.log('sort de p2, 2 à p1 (pas un adversaire de p1)',await info());
  hit('p2','p2',2,false,true);h.log('sort de p2 sur p2',await info());
};
