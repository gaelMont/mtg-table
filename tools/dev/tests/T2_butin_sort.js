module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];pick=null;S.active='p1';S.phase='main1';S.turn=4;S.ts={};for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];}0`);
  await h.add('Forest','library','p1');await h.add('Forest','library','p2');await h.add('Grizzly Bears','library','p2');
  await h.jsa(`const p=addPerm(clone(await dbCard('Share the Spoils')),'p1');render();emit({type:'etb',uid:p.uid});pushPending();while(S.stack.length&&!pick)resolveTop();return 1`);
  h.js(`R.X=compute(S).X;(()=>{const e=Z('p2','exile')[0];openCheck(e.card,'p1','cast',null,null,e.id);pick.force=true;doStack();pushPending();for(let i=0;i<5&&S.stack.length&&!pick;i++)resolveTop();render()})();0`);
  h.log('sort : jeu',h.js(`S.perms.map(p=>p.card.name+' '+p.controller+'/'+p.owner).join(',')`),'| exil',h.js(`S.players.slice(0,2).map(p=>Z(p.id,'exile').map(e=>e.card.name).join('+')).join(' / ')`));
};
