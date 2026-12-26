// Batailles (310) : arrivée avec défense et protecteur, attaque, blessures, défaite du Siège et lancement transformé.
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';S.turn=5;S.players.forEach(p=>{p.lost=false;p.life=40});0`);
  const b=await h.add('Invasion of Dominaria','battlefield','p1');
  h.log('défense',h.js(`S.perms.find(p=>p.uid==='${b}').counters.defense`),'| protecteur',h.js(`S.perms.find(p=>p.uid==='${b}').protector`));
  const c=await h.add('Grizzly Bears','battlefield','p1');const c2=await h.add('Colossal Dreadmaw','battlefield','p1');
  const attaque=(u)=>h.js(`pick=null;S.phase='attack';S.combat=null;S.perms.forEach(p=>{p.sick=false;p.enteredTurn=0;p.tapped=false});atkSel={'${u}':'W:${b}'};declareAttackers(false);S.pending=[];S.phase='block';blkSel={};declareBlockers(true);S.pending=[];S.phase='damage';dealDamage(false);render();0`);
  attaque(c);
  h.log('après 2 blessures :',h.js(`S.perms.find(p=>p.uid==='${b}')?.counters.defense`));
  attaque(c2);h.js(`S.combat=null;S.phase='main2';render();0`);
  h.log('pile/attente',h.js(`[...S.stack,...S.pending].map(t=>t.ab?.text||t.text||t.name).join(' ; ').slice(0,40)`));
  h.js(`for(let i=0;i<4&&(S.stack.length||S.pending.length);i++){if(S.pending.length&&!S.stack.length)pushPending();if(S.stack.length)resolveTop({});render();}0`);
  h.log('en jeu',h.js(`S.perms.some(p=>p.uid==='${b}')`),'| exil',h.js(`Z('p1','exile').map(e=>e.card.name+(e.freeSrc?' ('+e.freeSrc+')':'')).join(',')`));
  const id=h.js(`Z('p1','exile')[0]?.id`);
  h.js(`S.phase='attack';openCheck(Z('p1','exile')[0].card,'p1','cast',null,null,'${id}',1);render();0`);
  h.log('lançable',h.js(`!!pick&&pick.valid`),h.js(`pick?.way`));
  h.js(`doStack();render();0`);
  h.js(`for(let i=0;i<4&&S.stack.length;i++){resolveTop({});render();}0`);
  h.log('arrivé',h.js(`S.perms.filter(p=>p.transformed).map(p=>R.X.objs[p.uid].name+' '+R.X.objs[p.uid].p+'/'+R.X.objs[p.uid].t).join(',')`));
  // créature d'un adversaire du protecteur ; le protecteur, lui, ne peut pas attaquer (310.8b) ; Foudre
  h.js(`pick=null;toast='';S.perms=[];S.stack=[];S.pending=[];S.combat=null;S.active='p1';S.phase='attack';0`);
  const b2=await h.add('Invasion of Dominaria','battlefield','p2');const a=await h.add('Grizzly Bears','battlefield','p1');
  h.js(`S.perms.forEach(p=>{p.sick=false;p.enteredTurn=0});render();0`);
  h.log('protecteur',h.js(`S.perms.find(p=>p.uid==='${b2}').protector`),'| attaque refusée au protecteur',h.js(`atkSel={'${a}':'W:${b2}'};declareAttackers(false);/310\\.8b/.test(toast)`));
  h.log('choix proposé',h.js(`S.perms.find(p=>p.uid==='${b}')?'?':(S.active='p2',S.perms.find(p=>p.uid==='${a}').controller='p2',render(),document.body.innerHTML.includes('bataille protégée par'))`));
};
