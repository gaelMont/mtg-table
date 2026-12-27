// Weftwalking : le premier sort de chaque joueur pendant chacun de ses tours peut être lancé sans payer son coût de mana (118.9).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};S.active='p1';S.phase='main1';S.turn=3;0`);
  await h.add('Weftwalking','battlefield','p1');
  const a=await h.add('Grizzly Bears','hand','p1'),b=await h.add('Grizzly Bears','hand','p2');
  const ways=(id,pid)=>h.js(`(()=>{R.X=compute(S).X;const pk={kind:'cast',player:'${pid}',from:'${id}',fromZone:'hand',card:locate('${id}').e.card,xs:{},optSel:[],way:-1};return waysFor(pk).filter(x=>x.w.k==='mayAlt').map(x=>'gratuit, coût ['+(costOf({...pk,way:x.i,wayObj:x.w})||'')+']').join(';')||'aucune'})()`);
  h.log('tour p1 : p1',ways(a,'p1'),'| p2',ways(b,'p2'));
  h.js(`S.active='p2';0`);h.log('tour p2 : p1',ways(a,'p1'),'| p2',ways(b,'p2'));
  h.js(`S.active='p1';openCheck(locate('${a}').e.card,'p1','cast',null,null,'${a}');const W_=waysFor(pick).find(x=>x.w.k==='mayAlt');pick.way=W_.i;pick.wayObj=W_.w;pick.force=true;pick.valid=false;doStack();0`);
  h.log('pile',h.js(`S.stack.map(x=>x.name).join()`));
  const c=await h.add('Grizzly Bears','hand','p1');
  h.log('après un premier sort : p1',ways(c,'p1'));
  h.js(`S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};S.stack=[];0`);h.log('nouveau tour : p1',ways(c,'p1'));
};
