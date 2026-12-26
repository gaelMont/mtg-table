// All Will Be One : tout ajout de marqueurs par toi, sur un permanent ou un joueur, fait des blessures égales à leur nombre (122.6).
module.exports=async(W,h)=>{
  const reset=async()=>{h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{p.life=40;p.poison=0;p.energy=0;for(const z of ['hand','library','graveyard','exile'])Z(p.id,z).length=0});0`);await h.add('All Will Be One','battlefield','p1');};
  const pend=()=>h.js(`S.pending.map(t=>t.srcName+' n='+t.ev.n).join(' | ')||'rien'`);
  const bear=async p=>h.add('Grizzly Bears','battlefield',p);
  await reset();const b=await bear('p1');
  h.js(`poserMarqueurs(S.perms.find(p=>p.uid==='${b}'),'+1/+1',3,'p1');0`);h.log('3 marqueurs sur ma créature :',pend());
  h.js(`S.pending=[];poserMarqueurs(P_('p2'),'poison',2,'p1');0`);h.log('2 poison à un joueur :',pend());
  h.js(`S.pending=[];poserMarqueurs(P_('p1'),'energy',4,'p1');0`);h.log('4 énergie sur moi :',pend());
  h.js(`S.pending=[];poserMarqueurs(S.perms.find(p=>p.uid==='${b}'),'+1/+1',1,'p2');0`);h.log('posé par l’adversaire :',pend());
  h.js(`S.pending=[];const q=S.perms.find(p=>p.uid==='${b}');poserMarqueurs(q,'+1/+1',1,'p1','g1');poserMarqueurs(q,'flying',2,'p1','g1');0`);h.log('deux sortes en même temps :',pend());
  // arrivée avec des marqueurs (122.6) : planeswalker
  h.js(`S.pending=[];0`);await h.jsa(`const c=clone(await dbCard('Jace Beleren'));const p=addPerm(c,'p1',{enteredTurn:S.turn});emit({type:'etb',uid:p.uid});return 1`);h.log('planeswalker qui arrive :',pend());
  // résolution réelle : cible et blessures
  await reset();const mine=await bear('p1'),foe=await bear('p2');
  h.js(`poserMarqueurs(P_('p2'),'poison',5,'p1');pushPending();0`);
  const tg=h.js(`S.stack[0].units[0].targets[0]`);h.log('cible choisie chez l’adversaire :',tg===foe,tg===mine);
  h.js(`resolveTop();0`);h.log('effet :',h.js(`S.log.map(x=>x.t||x).join(' / ').match(/inflige [0-9]+ à [A-Za-z ]+/)?.[0]||'-'`));
};
