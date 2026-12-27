// Witchbane Orb (malédictions attachées à vous), Witch-king (force minimale), Witch Hunt (adversaire au hasard).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const run=()=>h.js(`pushPending();resolveTop();0`);
  // Orb : ne détruit que les malédictions attachées à son contrôleur
  reset();
  for(const [n,ctl,at] of [['Curse of Exhaustion','p2','P:p1'],["Curse of Death's Hold",'p1','P:p2']])
    await h.jsa(`const c=await dbCard(${JSON.stringify(n)});const p=addPerm(clone(c),'${ctl}');p.attachedTo='${at}';return 0;`);
  const o=await h.add('Witchbane Orb','battlefield','p1');
  h.js(`emit({type:'etb',uid:'${o}'},compute(S).X);0`);run();
  h.log('orb',h.js(`S.perms.map(p=>p.card.name).sort().join(', ')`),'| défense',h.js(`playerKws('p1').join()`));
  // Witch-king : le défenseur sacrifie parmi les forces minimales (ici deux à égalité)
  reset();
  const wk=await h.add('Witch-king, Bringer of Ruin','battlefield','p1');
  const a=await h.add('Grizzly Bears','battlefield','p2');await h.add('Colossal Dreadmaw','battlefield','p2');
  const b=await h.add('Runeclaw Bear','battlefield','p2');await h.add('Grizzly Bears','battlefield','p1');
  h.js(`emit({type:'attacks',uid:'${wk}',defender:'p2',player:'p1'},compute(S).X);0`);run();
  h.log('choix',h.js(`pick?'demandé':'aucun'`));
  h.js(`if(pick)answer(['${b}']);0`);
  h.log('roi',h.js(`S.perms.map(p=>p.card.name+':'+p.controller).sort().join(', ')`));
  // Witch Hunt : cible au hasard parmi les adversaires, sans question, puis contrôle
  reset();
  h.js(`S.players.push({id:'p3',name:'J3',life:40,zones:{hand:[],library:freshLib(),graveyard:[],exile:[]}});0`);
  const w=await h.add('Witch Hunt','battlefield','p1');
  h.js(`window.__r=Math.random;Math.random=()=>0.99;emit({type:'step',step:'end',player:'p1'},compute(S).X);render();0`);
  h.log('menu',h.js(`document.querySelector('#pendZone select')?'oui':'non'`),'mention',h.js(`/au hasard/.test(document.querySelector('#pendZone').textContent)`));
  h.js(`pushPending();Math.random=window.__r;0`);
  const tgt=()=>h.js(`JSON.stringify(S.stack[S.stack.length-1]?.units[0].targets)`);
  h.log('cible',tgt());
  h.js(`resolveTop();render();0`);
  h.log('contrôle',h.js(`compute(S).X.objs['${w}'].controller`));
  // un adversaire avec la défense talismanique n'est jamais tiré
  reset();
  const w2=await h.add('Witch Hunt','battlefield','p1');await h.add('Witchbane Orb','battlefield','p3');
  h.js(`window.__r=Math.random;Math.random=()=>0.99;emit({type:'step',step:'end',player:'p1'},compute(S).X);pushPending();Math.random=window.__r;0`);
  h.log('talismanique',tgt());
};
