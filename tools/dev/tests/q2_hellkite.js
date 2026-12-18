// Territorial Hellkite : adversaire au hasard non attaqué lors du dernier combat, attaque obligatoire ; sinon elle s'engage (508.1d)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.turn=1;S.phase='main1';0`);
  const hk=await h.add('Territorial Hellkite','battlefield','p1');
  const info=()=>h.js(`(()=>{const p=S.perms.find(q=>q.uid==='${hk}');return 'cible '+(p.mustAttack||'-')+' | dernier '+((p.params||{}).lastAttacked||'-')+' | engagée '+!!p.tapped})()`);
  const drain=()=>h.js(`let g=0;while((S.pending.length||S.stack.length)&&g++<9){if(S.pending.length)pushPending();else resolveTop();}0`);
  const begin=()=>{h.js(`emit({type:'step',step:'bcombat',player:'p1'},compute(S).X);0`);drain();};
  const nPl=h.js(`S.players.length`);h.log('joueurs',nPl);
  // cas 1 : jamais attaqué, à 2 joueurs : la cible est l'unique adversaire
  begin();h.log('1er combat',await info());
  // elle attaque p2
  h.js(`emit({type:'attacks',uid:'${hk}',defender:'p2'},compute(S).X);0`);drain();
  h.log('après attaque',await info());
  h.js(`S.perms.forEach(p=>{if(p.mustAttackEoc){delete p.mustAttack;delete p.mustAttackTurn;delete p.mustAttackEoc;}});0`);
  // 2e combat : p2 exclu, aucun autre adversaire : elle s'engage
  begin();h.log('2e combat (seul adversaire déjà attaqué)',await info());
  // 3e combat : elle n'a pas attaqué au dernier combat : p2 de nouveau possible
  h.js(`S.perms.find(q=>q.uid==='${hk}').tapped=false;0`);
  begin();h.log('3e combat (n\'a pas attaqué au dernier)',await info());
  // à trois joueurs : après avoir attaqué p2, seule p3 peut être choisie (aléa sans effet : un seul candidat)
  h.js(`S.players.push({id:'p3',name:'J3',life:40,zones:{hand:[],library:freshLib(),graveyard:[],exile:[]}});const q=S.perms.find(q=>q.uid==='${hk}');q.tapped=false;q.params.lastAttacked='p2';q.params.lastAttackedBy='p1';0`);
  begin();h.log('3 joueurs, p2 déjà attaqué',await info());
};
