// Treasure Chest : la recherche du 20 vient après le jet ; l'artefact peut aller sur le champ de bataille (« may »), sinon en main.
module.exports=async(W,h)=>{
  const essai=async(carte,roll,oui)=>{
    h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.players.forEach(p=>['hand','library','graveyard','exile'].forEach(z=>Z(p.id,z).length=0));0`);
    for(const n of ['Forest','Island',carte,'Swamp'])await h.add(n,'library','p1');
    const t=await h.add('Treasure Chest','battlefield','p1');
    h.js(`window._R=Math.random;0`);const vu=[];
    h.js(`openCheck(null,null,'ability','${t}',0);render();pick.valid=false;doStack();0`);
    const avant=h.js(`!!pick`);
    h.js(`Math.random=()=>${(roll-1)/20+0.01};topRun(()=>resolveTop());0`);let n=0;
    while(n++<5&&h.js(`!!pick`)){const q=JSON.parse(h.js(`JSON.stringify(pick.qs[pick.i])`));const o=q.opts||q.a;vu.push(q.key.split(':')[0]);const v=q.key.startsWith('z')?(o.find(x=>x[1].startsWith(carte))||o[0])[0]:o[oui?0:o.length-1][0];h.js(`answer(${JSON.stringify(q.pickN?[v]:v)})`);}
    h.js(`Math.random=window._R;0`);
    h.log(carte,'jet',roll,oui?'oui':'non','| avant le jet',avant,'| questions',vu.join(),'| bf',h.js(`S.perms.map(p=>p.card.name).join()||'-'`),'| main',h.js(`Z('p1','hand').map(e=>e.card.name).join()||'-'`),'| bib',h.js(`Z('p1','library').length`));
  };
  await essai('Sol Ring',20,true);await essai('Sol Ring',20,false);await essai('Grizzly Bears',20,true);await essai('Sol Ring',1,true);
};
