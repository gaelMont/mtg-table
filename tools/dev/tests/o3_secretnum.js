// Wheel of Misfortune : nombres secrets, dégâts au plus haut, main défaussée et 7 cartes piochées par qui n'a pas choisi le plus bas.
module.exports=async(W,h)=>{
  const run=async(n1,n2)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';P_('p1').life=20;P_('p2').life=20;for(const p of ['p1','p2']){Z(p,'hand').length=0;Z(p,'library').length=0;Z(p,'graveyard').length=0;}0`);
    for(const p of ['p1','p2']){for(let i=0;i<10;i++)await h.add('Forest','library',p);for(let i=0;i<2;i++)await h.add('Island','hand',p);}
    const r=await h.add('Wheel of Misfortune','hand','p1');
    h.js(`openCheck(Z('p1','hand').find(x=>x.card.name==='Wheel of Misfortune').card,'p1','cast',null,null,'${r}');if(pick)doStack();0`);
    h.js(`resolveTop();0`);
    const ans=[n1,n2];let g=0;while(h.js(`!!pick`)&&g++<6){h.js(`answer(${JSON.stringify(String(ans.shift()))})`);}
    h.log(`p1=${n1} p2=${n2} : PV`,h.js(`P_('p1').life`),h.js(`P_('p2').life`),'| mains',h.js(`Z('p1','hand').length`),h.js(`Z('p2','hand').length`),'| cimetières',h.js(`Z('p1','graveyard').length`),h.js(`Z('p2','graveyard').length`));
  };
  await run(3,1);await run(2,2);await run(0,5);
};
