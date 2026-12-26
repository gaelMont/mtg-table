// Thrumming Stone : ondulation 4 accordée aux sorts lancés (702.60a).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';S.turn=5;Z('p1','library').length=0;Z('p1','hand').length=0;0`);
  await h.add('Thrumming Stone','battlefield','p1');
  for(const n of ['Forest','Grizzly Bears','Forest','Grizzly Bears','Island'])await h.add(n,'library','p1');
  h.js(`const L=Z('p1','library');L.splice(0,L.length,...L.slice().reverse());0`);
  const c=await h.add('Grizzly Bears','hand','p1');
  const lib=()=>h.js(`Z('p1','library').map(e=>e.card.name).join(',')`);
  h.log('biblio',lib());
  h.js(`const l=locate('${c}');openCheck(l.e.card,'p1','cast',null,null,'${c}');pick.autopay=false;render();doStack();pushPending();render();0`);
  h.log('pile',h.js(`S.stack.map(s=>s.name).join(' | ')`));
  h.js(`resolveTop();render();0`);
  h.log('question',h.js(`pick?.qs?.[pick.i]?.q||'aucune'`));
  h.js(`pick.tmp=['y'];const d=pick;d.A[d.qs[d.i].key]=['y'];const done=d.done;pick=null;done(d.A);render();0`);
  h.log('boucle',h.js(`S.loop?S.loop.kind+' '+S.loop.castable.length:'aucune'`));
  h.js(`const id=S.loop.castable[0];const l=locate(id);openCheck(l.e.card,'p1','cast',null,null,id);pick.autopay=false;render();doStack();render();0`);
  h.log('pile',h.js(`S.stack.map(s=>s.name).join(' | ')`));
  h.js(`loopStep('loopstop',{});pushPending();render();0`);
  h.log('biblio',lib());
  h.log('pile finale',h.js(`S.stack.concat(S.pending).map(s=>s.name||s.srcName).join(' | ')`));
};
