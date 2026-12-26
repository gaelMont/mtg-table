// Storm of Souls : les créatures reviennent en Esprits 1/1 avec le vol, déjà à l'arrivée ; le sort s'exile.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  await h.add('Grizzly Bears','graveyard','p1');await h.add('Colossal Dreadmaw','graveyard','p1');await h.add('Shock','graveyard','p1');
  await h.add('Storm of Souls','hand','p1');
  h.js(`window.__seen=[];const e0=emit;emit=(ev,X)=>{if(ev.type==='etb'){const o=compute(S).X.objs[ev.uid];window.__seen.push(o.p+'/'+o.t+' '+o.sub.includes('Spirit'));}return e0(ev,X);};openCheck(Z('p1','hand')[0].card,'p1','cast',null,null,Z('p1','hand')[0].id);render();doStack();resolveTop();0`);
  h.log('à l\'arrivée',h.js(`window.__seen.join(' ; ')`));
  h.log(h.js(`(()=>{const X=compute(S).X;return S.perms.map(p=>{const o=X.objs[p.uid];return o.name+' '+o.p+'/'+o.t+' '+o.sub.join('+')+' vol='+JSON.stringify(o.abilities||o.kws||'').includes('Flying')}).join(' | ')})()`));
  h.log('cim',h.js(`Z('p1','graveyard').map(e=>e.card.name).join(',')`),'exil',h.js(`Z('p1','exile').map(e=>e.card.name).join(',')`));
};
