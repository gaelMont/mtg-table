// Stalking Leonin : cible « attaquant le joueur » (pas un planeswalker) et exil seulement si le joueur choisi la contrôle (506.3, 608.2c).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];0`);
  h.js(`for(const n of [3])S.players.push({id:'p'+n,name:'J'+n,life:40,zones:{hand:[],library:freshLib(),graveyard:[],exile:[]}});0`);
  const L=await h.add('Stalking Leonin','battlefield','p1');
  const pw=await h.add('Jace Beleren','battlefield','p1');
  const b2=await h.add('Grizzly Bears','battlefield','p2');
  const b3=await h.add('Hill Giant','battlefield','p3');
  const b2w=await h.add('Runeclaw Bear','battlefield','p2');
  h.js(`S.active='p2';S.phase='attack';ensureCombat();S.combat.attackers['${b2}']='p1';S.combat.attackers['${b3}']='p1';S.combat.attackers['${b2w}']='W:${pw}';0`);
  const legal=u=>h.js(`legalAny('${u}',{types:['Creature'],attackingYouOnly:1},{controller:'p1'},compute(S).X).ok`);
  h.log('attaque p1 (p2)',legal(b2),'attaque p1 (p3)',legal(b3),'attaque son planeswalker',legal(b2w));
  h.js(`S.perms.find(q=>q.uid==='${L}').params={...(S.perms.find(q=>q.uid==='${L}').params||{}),chosenPlayer:'p2'};0`);
  const res=async u=>{await h.jsa(`const X=compute(S).X;const so={name:'Stalking Leonin',controller:'p1',srcUid:'${L}',params:{chosenPlayer:'p2'},card:{}};const c=clone(await dbCard('Stalking Leonin'));runActions0(c.activations[0].actions,so,X,['${u}']);return 1`);return h.js(`S.perms.some(q=>q.uid==='${u}')`);};
  h.log('cible de p3 (pas le joueur choisi), reste en jeu',await res(b3));
  h.log('cible de p2 (joueur choisi), reste en jeu',await res(b2));
};
