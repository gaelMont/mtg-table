// Hostile Negotiations : deux piles face cachée, une retournée, l'adversaire choisit (700.3).
module.exports=async(W,h)=>{
  const noms=['Grizzly Bears','Raging Goblin','Forest','Island','Plains','Mountain','Swamp'];
  for(const [up,ch,nLib] of [['1','1',7],['2','1',7],['1','2',2]]){
    h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';P_('p1').life=40;for(const z of ['library','hand','graveyard','exile'])Z('p1',z).length=0;0`);
    for(const n of noms.slice(0,nLib))await h.add(n,'library','p1');
    const l0=h.js(`Z('p1','library').map(e=>e.card.name).join(', ')`);
    const c=await h.add('Hostile Negotiations','hand','p1');
    h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${c}').card,'p1','cast',null,null,'${c}');pick.autopay=false;render();doStack();resolveTop();render();0`);
    for(let k=0;k<5&&h.js(`!!pick?.qs`);k++){const q=h.js(`pick.qs[pick.i]`);const hp2=q.key.startsWith('hp2');if(hp2)h.log('  question adverse :',q.q);h.js(`answer('${hp2?ch:up}')`);}
    const z=n=>h.js(`Z('p1','${n}').map(e=>e.card.name+(e.faceDown?' (cachée)':'')).join(', ')`);
    h.log('biblio avant :',l0);
    h.log(`retournée ${up}, choisie ${ch} | main : ${z('hand')} | cimetière : ${z('graveyard')} | exil : ${z('exile')} | PV ${h.js(`P_('p1').life`)} | biblio ${h.js(`Z('p1','library').length`)}`);
  }
};
