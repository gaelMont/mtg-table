// Sindbad : pioche et révèle ; si ce n'est pas un terrain, défausse (701.9).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const v=await h.add('Sindbad','battlefield','p1');
  const st=()=>h.js(`'main '+Z('p1','hand').map(e=>e.card.name).join(',')+' | cim '+Z('p1','graveyard').map(e=>e.card.name).join(',')`);
  const run=()=>{h.js(`openCheck(null,null,'ability','${v}',0);pick.sel={};render();doStack();0`);h.js(`resolveTop();0`);};
  await h.add('Forest','library','p1');
  h.log('A terrain');run();h.log(' ',st());
  h.js(`S.perms.find(p=>p.uid==='${v}').tapped=false;0`);
  await h.add('Grizzly Bears','library','p1');
  h.log('B non-terrain');run();h.log(' ',st());
};
