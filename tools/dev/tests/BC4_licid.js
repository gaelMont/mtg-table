// Licid : « perd cette capacité » retirée en couche 6 (613.1f), rendue quand l'effet prend fin ; Necrotic Ooze n'en hérite pas.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];pick=null;S.mpool={};S.active='p1';S.phase='main1';0`);
  const lic=await h.add('Corrupting Licid');const bear=await h.add('Grizzly Bears','battlefield','p2');
  const ooze=await h.add('Necrotic Ooze');
  const etat=()=>h.js(`(()=>{render();const o=R.X.objs['${lic}'];return JSON.stringify([o.abilities.filter(a=>a.kind==='activated').length,actsOf(S.perms.find(x=>x.uid==='${lic}')).length])})()`);
  h.log('avant',etat());
  h.js(`S.perms[0].enteredTurn=0;S.mpool={p1:{'B|':2}};render();openCheck(null,null,'ability','${lic}',0);pick.sel={'0':['${bear}']};render();doStack();resolveTop();render();0`);
  h.log('aura',etat());
  h.js(`S.perms.find(x=>x.uid==='${lic}').tapped=false;openCheck(null,null,'ability','${lic}',0);0`);
  h.log('réactivation refusée',h.js(`!pick`));h.js(`pick=null;toast='';0`);
  h.js(`openCheck(S.perms.find(x=>x.uid==='${lic}').card,'p1','special','${lic}',-4,null);render();doStack();render();0`);
  h.log('après {B}',etat());
};
