// Wild Pair : créature lancée depuis la main, recherche d'une créature de même total force+endurance (ptSum / evPT).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';Z('p1','hand').length=0;Z('p1','library').length=0;0`);
  await h.add('Wild Pair','battlefield','p1');
  for(const n of ['Llanowar Elves','Hill Giant','Runeclaw Bear','Colossal Dreadmaw','Wild Pair'])await h.add(n,'library','p1');
  const r=await h.add('Grizzly Bears','hand','p1');
  h.js(`openCheck(Z('p1','hand').find(x=>x.card.name==='Grizzly Bears').card,'p1','cast',null,null,'${r}');if(pick)doStack();0`);
  h.js(`resolveTop();0`);
  let g=0;h.js(`pushPending();0`);while(h.js(`S.pending&&S.pending.length||S.stack.length||!!pick`)&&g++<12){
    if(h.js(`!!pick`)){const k=h.js(`pick.qs?pick.qs[pick.i].key:''`);if(k.startsWith('z:'))h.log('choix proposés',h.js(`pick.qs[pick.i].opts.map(o=>o[1]).join(',')`));const q=h.js(`pick.qs?pick.qs[pick.i]:null`);h.js(q&&q.a?`answer('yes')`:q&&q.opts?`answer(${JSON.stringify([q.opts[0][0]])})`:`answer('yes')`);}
    else if(h.js(`S.stack.length`))h.js(`resolveTop();0`);else break;h.js(`pushPending();0`);}
  h.log('champ',h.js(`S.perms.filter(p=>p.controller==='p1').map(p=>p.card.name).sort().join(',')`),'| bibliothèque',h.js(`Z('p1','library').map(e=>e.card.name).sort().join(',')`));
};
