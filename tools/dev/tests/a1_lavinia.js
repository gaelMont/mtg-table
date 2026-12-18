// Lavinia, Azorius Renegade : restriction de lancement (valeur de mana > terrains) et contre des sorts lancés sans mana.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p2';S.phase='main1';0`);
  await h.add('Lavinia, Azorius Renegade','battlefield','p1');
  const can=(n,pid)=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));pick={mode:'check',card:c,player:'${pid}',fromZone:'hand'};const t=timing(c,'${pid}','cast');pick=null;return t.ok?'autorisé':'interdit : '+t.L.filter(x=>x[0]==='no').map(x=>x[1].slice(0,40)).join('|')`);
  await h.add('Plains','battlefield','p2');
  for(const n of ['Lightning Bolt','Counterspell','Grizzly Bears','Wrath of God'])h.log('adversaire 1 terre',n,await can(n,'p2'));
  await h.add('Plains','battlefield','p2');
  h.log('adversaire 2 terres','Counterspell',await can('Counterspell','p2'));
  await h.add('Plains','battlefield','p2');await h.add('Plains','battlefield','p2');
  h.log('adversaire 4 terres','Wrath of God',await can('Wrath of God','p2'));
  h.log('Lavinia, son contrôleur, 0 terre','Counterspell',await can('Counterspell','p1'));
  // contre : sort lancé sans mana dépensé (601.2h) contre sort payé
  const cast=async(n,spent)=>{h.js(`S.stack=[]`);return h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',card:c,controller:'p2',owner:'p2',params:{},manaSpentN:${spent}});const so=S.stack[S.stack.length-1];emit({type:'cast',player:'p2',card:c,stackUid:so.uid,manaSpent:${spent}});pushPending();return S.stack.length`);};
  h.log('sort payé : pile',await cast('Lightning Bolt',1));
  h.log('sort gratuit : pile',await cast('Lightning Bolt',0));
  h.js(`resolveTop();0`);h.log(' après résolution : pile',h.js(`S.stack.length`),'cimetière p2',h.js(`Z('p2','graveyard').map(e=>e.card.name).join(',')`));
};
