// Rushed Rebirth : à la mort de la créature choisie, chercher une créature de valeur de mana strictement inférieure (mana en dernier état connu).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.active='p1';S.phase='main1';Z('p1','library').length=0;0`);
  const b=await h.add('Hill Giant','battlefield','p2');
  for(const n of ['Grizzly Bears','Elvish Mystic','Hill Giant','Forest'])await h.add(n,'library','p1');
  const r=await h.add('Rushed Rebirth','hand','p1');
  h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${r}').card,'p1','cast',null,null,'${r}');pick.sel={'0':['${b}']};pick.forced=true;render();doStack();resolveTop();0`);
  h.log('différées',h.js(`S.delayed.length`));
  h.js(`removePerm('${b}','gy',R.X);render();pushPending();resolveTop();0`);
  h.log('choix',h.js(`!!pick&&!!pick.qs`),h.js(`pick&&pick.qs?(pick.qs[pick.i].opts||[]).map(o=>o[1]).join(' / '):''`));
  h.js(`if(pick&&pick.qs){const q=pick.qs[pick.i];const o=(q.opts||[]).find(o=>/Grizzly/.test(o[1]));answer([o[0]]);}render();0`);
  h.log('champ p1',h.js(`S.perms.filter(p=>p.controller==='p1').map(p=>p.card.name+(p.tapped?' (engagé)':'')).join(', ')`));
};
