// Rowen : la première carte piochée du tour est révélée ; un terrain de base révélé ainsi fait piocher.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.ts.drawn={};0`);
  await h.add('Rowen','battlefield','p1');
  const run=async(top,label)=>{
    h.js(`Z('p1','library').length=0;Z('p1','hand').length=0;S.pending=[];S.stack=[];S.ts.drawn={};0`);
    for(const n of top)await h.add(n,'library','p1');
    h.js(`drawP('p1',1);render();0`);
    const n=h.js(`S.pending.length`);if(n)h.js(`pushPending();resolveTop();render();0`);
    h.log(label,'| déclenchée',n,'| main',h.js(`Z('p1','hand').map(e=>e.card.name).join(', ')`));
  };
  await run(['Grizzly Bears','Forest'],'base');
  await run(['Forest','Grizzly Bears'],'créature');
  await run(['Forest','Taiga'],'terrain non-base');
  h.js(`Z('p1','library').length=0;Z('p1','hand').length=0;S.pending=[];S.ts.drawn={p1:1};0`);await h.add('Forest','library','p1');
  h.js(`drawP('p1',1);0`);h.log('deuxième pioche | déclenchée',h.js(`S.pending.length`));
};
