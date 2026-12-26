// Share the Spoils : exil à l'arrivée, seul le joueur actif joue, une fois par tour, mana de toute couleur, puis exil du dessus de sa bibliothèque
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.emblems=[];pick=null;S.active='p1';S.phase='main1';S.turn=4;S.ts={};for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];}0`);
  for(const p of ['p1','p2']){await h.add('Forest','library',p);await h.add(p==='p1'?'Mountain':'Grizzly Bears','library',p);}
  const top=p=>h.js(`Z('${p}','library')[0].card.name`);
  h.log('dessus :',top('p1'),top('p2'));
  await h.jsa(`const p=addPerm(clone(await dbCard('Share the Spoils')),'p1');render();emit({type:'etb',uid:p.uid});pushPending();while(S.stack.length&&!pick)resolveTop();render();return 1`);
  const ex=()=>h.js(`S.players.slice(0,2).map(p=>Z(p.id,'exile').map(e=>e.card.name+(e.exiledWith?'*':'')).join('+')).join(' / ')`);
  h.log('exil :',ex());
  const perm=(who,pl)=>h.js(`R.X=compute(S).X;(()=>{const e=Z('${who}','exile')[0];const r=permission(e.card,e.id,'exile','${pl}');return r?'oui'+(r.anyMana?' (toute couleur)':''):'non'})()`);
  h.log('p1 actif : p1 sur carte de p2',perm('p2','p1'),'· p2 sur sa carte',perm('p2','p2'));
  h.js(`S.active='p2';0`);h.log('p2 actif : p2 sur carte de p1',perm('p1','p2'),'· p1',perm('p1','p1'));
  h.js(`(()=>{const e=Z('p1','exile')[0];R.X=compute(S).X;pick={mode:'check',kind:'land',card:e.card,player:'p2',from:e.id,fromZone:'exile',sel:{},force:true};doStack();pushPending();while(S.stack.length&&!pick)resolveTop();render()})();0`);
  h.log('après terrain : jeu',h.js(`S.perms.filter(p=>p.card.types.includes('Land')).map(p=>p.card.name+' '+p.controller).join(',')`),'· exil',ex());
  h.log('2e jeu ce tour :',perm('p2','p2'));
  h.js(`S.turn=5;S.ts={};S.active='p1';emit({type:'landPlayed',card:{name:'Island',types:['Land']},player:'p1',n:1});pushPending();while(S.stack.length&&!pick)resolveTop();0`);
  h.log('terrain joué de la main : exil',ex());
};
