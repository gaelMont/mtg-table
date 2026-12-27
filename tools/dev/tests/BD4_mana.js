// Radiant Lotus (pas une capacité de mana, couleur à la résolution), Gem Bazaar (couleur au hasard), différé avec plusieurs capacités {T}
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.players.forEach(p=>{Z(p.id,'hand').length=0;Z(p.id,'graveyard').length=0;});0`);
  const lo=await h.add('Radiant Lotus'),a=await h.add('Ornithopter');
  h.js(`R=compute(S);openCheck(null,null,'ability','${lo}',0);pick.sel={'0':['P:p2']};pick.xs=[[]];render();0`);
  h.log('sans artefact : payable',h.js(`xCheck(xCosts(pick)[0],0,pick,compute(S).X).ok`));
  h.js(`pick.xs=[['${lo}','${a}']];render();doStack();0`);h.log('pile',h.js(`S.stack.length`),'restent',h.js(`S.perms.length`));
  h.js(`resolveTop();0`);h.log('couleurs demandées',h.js(`pick.qs.map(q=>q.a.map(x=>x[0]).join('')).join()`));
  h.js(`const k=pick.qs[0].key;pick=null;resolveTop({[k]:'R'});0`);h.log('réserve p2',h.js(`JSON.stringify(Object.fromEntries(Object.entries(poolOf('p2')).map(([k,v])=>[k.split('|')[0],v])))`));
  h.js(`S.perms=[];for(const q of S.players)for(const k in poolOf(q.id))delete poolOf(q.id)[k];0`);
  h.js(`Math.random=()=>0.3;0`);const g=await h.add('Gem Bazaar');
  h.js(`const p=S.perms.find(x=>x.uid==='${g}');randomColor(p,'Gem Bazaar');0`);const col=()=>h.js(`S.perms.find(x=>x.uid==='${g}').params.chosenColor`);
  h.log('couleur',col(),'sources',h.js(`manaSources('p1',compute(S).X).map(s=>s.units.join('')).join()`));
  h.js(`Math.random=()=>0.9;const X=compute(S).X;const r=payable('p1','{U}',0,X);autoPay('p1',r,X);0`);h.log('après paiement automatique',col());
  h.js(`Math.random=()=>0.1;const p=S.perms.find(x=>x.uid==='${g}');p.tapped=false;R=compute(S);doManaAb('${g}',p.card.abilities.findIndex(a=>a.kind==='mana'));0`);h.log('après activation',col(),h.js(`Object.keys(poolOf('p1')).map(k=>k.split('|')[0]).join()`));
  // carte fictive : {G} simple, {U} avec capacité différée
  h.js(`S.perms=[];S.delayed=[];addPerm({name:'Essai',types:['Artifact'],abilities:[{kind:'mana',text:'{T}: Add {G}.'},{kind:'mana',text:'{T}: Add {U}. Draw a card at the next upkeep.',rider:{delayed:{step:'upkeep',then:[{do:'draw',who:'you',n:1}],text:'pioche'}}}]},'p1');0`);
  const paie=c=>h.js(`(()=>{const X=compute(S).X;S.delayed=[];S.perms[0].tapped=false;const r=payable('p1','${c}',0,X);if(!r.ok)return'non';autoPay('p1',r,X);return 'différés '+S.delayed.length})()`);
  h.log('{G}',paie('{G}'),'{U}',paie('{U}'),'{1}',paie('{1}'));
};
