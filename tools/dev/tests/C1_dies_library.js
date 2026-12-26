// « Meurt » puis retour dans la bibliothèque : position (dessus, dessous, N-ième) et mélange (401.3, 701.20).
module.exports=async(W,h)=>{
  const answer=()=>{for(let g=0;g<8&&h.js(`!!pick?.qs`);g++){const q=h.js(`pick.qs[pick.i]`);const v=q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):(q.a?q.a[0][0]:'y');h.js(`answer(${JSON.stringify(v)})`);}};
  const run=()=>{for(let g=0;g<8&&h.js(`!!(S.pending.length||S.stack.length)`);g++){h.js(`if(S.pending.length)pushPending();if(S.stack.length)resolveTop();render();0`);answer();}};
  // [carte, mélangée ?]
  const L=[['Alabaster Dragon',1],['Angel of Fury',1],['Cavalier of Gales',1],['Guan Yu, Sainted Warrior',1],['Lembas',1],['Triumph of Saint Katherine',1],['Arashin Sovereign'],['Avenging Angel'],['Dark Revenant'],['Undying Beast'],['Enigma Sphinx'],['Fell Horseman'],['Murderous Rider'],['Gandalf, White Rider'],['God-Eternal Oketra'],['Mortuary'],['The Cauldron of Eternity'],['Zask, Skittering Swarmlord'],['The Balrog, Flame of Udûn']];
  for(const [n,shuf] of L){
    h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];S.loop=null;S.active='p1';S.phase='main1';S.players.forEach(p=>{['graveyard','hand','exile','library'].forEach(z=>Z(p.id,z).length=0)});0`);
    for(let i=0;i<8;i++)await h.add('Island','library','p1');
    const u=await h.add(n,'battlefield','p1');let die=u,who=n;
    if(/Mortuary|Cauldron|Zask/.test(n)){who=n.startsWith('Zask')?'Giant Cockroach':'Grizzly Bears';die=await h.add(who,'battlefield','p1');}
    if(/Balrog/.test(n)){who=n;die=await h.add('Isamaru, Hound of Konda','battlefield','p2');}
    h.js(`{render();removePerm('${die}','gy',R.X);render();}0`);run();
    const i=h.js(`Z('p1','library').findIndex(e=>e.card.name===${JSON.stringify(who)})`),len=h.js(`Z('p1','library').length`);
    h.log(n,':',i<0?'PAS DANS LA BIBLIOTHEQUE':shuf?'mélangée dans la bibliothèque':`position ${i+1}/${len}`);
  }
};
