// Ghastly Conscription : les cartes de créature du cimetière ciblé sont manifestées ensemble sous le contrôle du lanceur (701.40a), propriétaire inchangé (108.3)
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';for(const p of S.players){Z(p.id,'graveyard').length=0;Z(p.id,'exile').length=0;}render();0`);
  await h.add('Grizzly Bears','graveyard','p2');await h.add('Serra Angel','graveyard','p2');await h.add('Forest','graveyard','p2');await h.add('Grizzly Bears','graveyard','p1');
  const s=await h.add('Ghastly Conscription','hand','p1');
  h.js(`R=compute(S);openCheck(Z('p1','hand').find(e=>e.id==='${s}').card,'p1','cast',null,null,'${s}');pick.sel[0]=['P:p2'];pick.autopay=false;render();doStack();0`);
  for(let i=0;i<8&&h.js(`!!(S.pending.length||S.stack.length)`);i++)h.js(`if(S.pending.length)pushPending();else resolveTop();render();0`);
  h.log(h.js(`(()=>{const X=compute(S).X;const f=S.perms.filter(p=>p.faceDown);return 'face cachée '+f.length+' ; '+f.map(p=>X.objs[p.uid].p+'/'+X.objs[p.uid].t+' ctl '+X.objs[p.uid].controller+' prop '+p.owner).join(' | ')})()`));
  h.log('cartes',h.js(`S.perms.map(p=>p.card.name).sort().join(', ')`));
  h.log('cimetière p2',h.js(`Z('p2','graveyard').map(e=>e.card.name).join(', ')`),'; p1',h.js(`Z('p1','graveyard').map(e=>e.card.name).sort().join(', ')`),'; exil',h.js(`Z('p2','exile').length`));
  h.log('retournables',h.js(`S.perms.filter(p=>p.turnUp).map(p=>p.turnUp.mana).sort().join(' ')`));
  h.js(`for(const p of S.perms.slice())removePerm(p.uid,'gy',compute(S).X);0`);
  h.log('après mort : cimetière p2',h.js(`Z('p2','graveyard').map(e=>e.card.name).sort().join(', ')`));
};
