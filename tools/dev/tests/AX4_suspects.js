// Suspects Oracle (Poultrygeist à Sledge-Class Seedship) : facultatifs, lancement du cimetière, forces différentes, cartes par couleur.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  for(const n of ['Poultrygeist','Rage Forger','Shard of Broken Glass'])h.log(n,'facultatif :',await h.jsa(`return (await dbCard(${JSON.stringify(n)})).abilities.some(a=>a.may);`));
  const g=await h.add("Raffine's Guidance",'graveyard','p1');await h.add('Grizzly Bears','battlefield','p1');
  h.log('Raffine du cimetière',h.js(`(()=>{const e=locate('${g}').e;openCheck(e.card,'p1','cast',null,null,e.id);const r=JSON.stringify(pick?.card?.ways?.map(w=>[w.zone,w.mana]));pick=null;return r})()`));
  const s=await h.jsa(`const c=await dbCard('Sawblade Slinger');const a=c.abilities[0];return JSON.stringify([chMulti({ab:a}),chMn({ab:a}),chN({ab:a})]);`);
  h.log('Sawblade [multi,min,max]',s);
  const run=(acts,A,extra='')=>h.js(`(()=>{const so={uid:'x',name:'essai',controller:'p1',src:{controller:'p1',colors:[],types:[],name:'essai',kws:[]},srcUid:null,params:{},remembered:[],units:[]${extra}};runActions(${acts},so,compute(S).X,[],${A},'a:t');return 0;})()`);
  const vide=()=>h.js(`for(const e of [...Z('p1','library'),...Z('p1','hand'),...Z('p1','exile')])takeCard(e.id);S.perms=[];0`);
  vide();const L=[];for(const n of ['Grizzly Bears','Runeclaw Bear','Craw Wurm'])L.push(await h.add(n,'library','p1'));
  const rip=await h.jsa(`return JSON.stringify((await dbCard('Rip, Spawn Hunter')).abilities[0].do.map(a=>({...a,n:3})));`);
  run(rip,JSON.stringify({'g:t.0:p1':L}));
  h.log('Rip en main :',h.js(`Z('p1','hand').map(e=>e.card.name).sort().join(', ')`));
  vide();for(const n of ['Forest','Grizzly Bears','Lightning Bolt','Craw Wurm'])await h.add(n,'library','p1');
  await h.add('Grizzly Bears','battlefield','p1');await h.add('Goblin Piker','battlefield','p1');
  const ids=h.js(`JSON.stringify(Object.fromEntries(Z('p1','library').map(e=>[e.card.name,e.id])))`);const I=JSON.parse(ids);
  const san=await h.jsa(`return JSON.stringify((await dbCard('Sanar, Innovative First-Year')).abilities[0].do);`);
  run(san,JSON.stringify({'rbc:t.1:R':[I['Lightning Bolt']],'rbc:t.1:G':[]}));
  h.log('Sanar exil :',h.js(`Z('p1','exile').map(e=>e.card.name).join(', ')`),'; bibliothèque',h.js(`Z('p1','library').length`));
  h.log('Sanar peut lancer :',h.js(`(()=>{const e=Z('p1','exile')[0];return !!permission(e.card,e.id,'exile','p1')})()`));
  const c=await h.add('Grizzly Bears','battlefield','p1');
  const anneau=v=>h.js(`P_('p1').ringBearer=${v?`'${c}'`:'null'};cond({notRingBearer:'${c}'},compute(S).X,{controller:'p1'})`);
  h.log('Sauron exile le jeton : porteur',anneau(true),'; non porteur',anneau(false));
};
