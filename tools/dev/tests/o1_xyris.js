// Xyris : pioche d'un adversaire hors première de l'étape de pioche, et pioche mutuelle selon les blessures de combat
module.exports=async(W,h)=>{
  const x=await h.add('Xyris, the Writhing Storm','battlefield','p1');
  for(let i=0;i<8;i++){await h.add('Forest','library','p1');await h.add('Forest','library','p2');}
  const snakes=()=>h.js(`S.perms.filter(p=>p.card.name==='Snake').length`);
  const run=()=>h.js(`let g=0;while(S.pending.length||S.stack.length){if(S.pending.length)pushPending();else resolveTop();if(++g>50)break;}0`);
  // étape de pioche de l'adversaire : la première ne compte pas, la seconde oui
  h.js(`S.active='p2';S.phase='draw';S.ts=S.ts||{};S.ts.drawn={};S.ts.dsDrawn={};drawP('p2',1);0`);await run();
  h.log('1re pioche étape de pioche, serpents',await snakes());
  h.js(`drawP('p2',1);0`);await run();
  h.log('2e pioche, serpents',await snakes());
  h.js(`S.phase='main1';drawP('p2',1);0`);await run();
  h.log('pioche hors étape, serpents',await snakes());
  h.js(`drawP('p1',1);0`);await run();
  h.log('pioche de toi, serpents',await snakes());
  // dégâts de combat : 3 cartes chacun
  const h1=h.js(`Z('p1','hand').length`),h2=h.js(`Z('p2','hand').length`);
  h.js(`const p=S.perms.find(q=>q.uid==='${x}');dealDmg(p,'P:p2',3,true,compute(S).X);0`);await run();
  h.log('cartes piochées toi',h.js(`Z('p1','hand').length`)-h1,'lui',h.js(`Z('p2','hand').length`)-h2);
};
