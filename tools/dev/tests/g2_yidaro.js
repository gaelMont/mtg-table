// Yidaro, Wandering Monster : cyclé, il est mélangé dans la bibliothèque ; à partir du 4e cyclage de la partie il arrive sur le champ de bataille (702.29, 603.6)
module.exports=async(W,h)=>{
  await h.js(`S.perms=[];S.stack=[];S.pending=[];0`);
  const where=()=>h.js(`(()=>{const p=S.perms.find(q=>q.card.name.startsWith('Yidaro'));if(p)return 'champ de bataille';const l=Z('p1','library').some(e=>e.card.name.startsWith('Yidaro'));const g=Z('p1','graveyard').some(e=>e.card.name.startsWith('Yidaro'));return l?'bibliothèque':g?'cimetière':'ailleurs'})()`);
  for(let i=1;i<=4;i++){
    await h.js(`for(const q of ['library','graveyard','hand'])Z('p1',q).splice(0,Z('p1',q).length);S.perms=[];S.stack=[];S.pending=[];0`);
    const id=await h.add('Yidaro, Wandering Monster','graveyard','p1');
    await h.jsa(`const c=Z('p1','graveyard')[0].card;const pl=P_('p1');pl.cycledNames=pl.cycledNames||{};pl.cycledNames[c.name]=${i};selfTrig(c,'p1','cycled',undefined,'${id}');return 1`);
    await h.js(`pushPending();resolveTop();0`);
    h.log('cyclage n°'+i,await where());
  }
  // la carte a quitté le cimetière avant la résolution : rien ne se passe
  await h.js(`for(const q of ['library','graveyard','hand'])Z('p1',q).splice(0,Z('p1',q).length);S.perms=[];S.stack=[];S.pending=[];0`);
  const id2=await h.add('Yidaro, Wandering Monster','graveyard','p1');
  await h.jsa(`const c=Z('p1','graveyard')[0].card;selfTrig(c,'p1','cycled',undefined,'${id2}');takeCard('${id2}');putCard('p1','exile',{id:'${id2}',card:c});return 1`);
  await h.js(`pushPending();resolveTop();0`);
  h.log('exilée avant résolution',await where());
  // chemin réel : cyclage par openCheck/doStack, compteur tenu par joueur
  await h.js(`for(const q of ['library','graveyard','hand'])Z('p1',q).splice(0,Z('p1',q).length);S.perms=[];S.stack=[];S.pending=[];P_('p1').cycledNames={};S.active='p1';S.phase='main1';0`);
  await h.add('Plains','battlefield','p1');await h.add('Mountain','battlefield','p1');await h.add('Mountain','library','p1');
  const id3=await h.add('Yidaro, Wandering Monster','hand','p1');
  await h.js(`const l=locate('${id3}');openCheck(l.e.card,'p1','zact',null,0,'${id3}');render();doStack();pushPending();0`);
  h.log('compteur après un cyclage',await h.js(`JSON.stringify(P_('p1').cycledNames)`));
  h.log('pile',await h.js(`S.stack.length>0?'non vide':'vide'`));
  await h.js(`let g=0;while((S.stack.length||S.pending.length)&&g++<6){pushPending();resolveTop();}0`);
  {const w=await where();const inHand=await h.js(`Z('p1','hand').some(e=>e.card.name.startsWith('Yidaro'))`);h.log('après résolution du déclencheur',(w==='bibliothèque'||inHand)?'bibliothèque ou main (pioche du cyclage aléatoire)':w);}
};
