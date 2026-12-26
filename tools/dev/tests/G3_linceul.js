// Autumn Willow : le joueur ciblé peut la cibler comme si elle n'avait pas le linceul, jusqu'à la fin du tour.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const a=await h.add('Autumn Willow','battlefield','p1');
  const ok=p=>h.js(`(()=>{const X=compute(S).X;return legalTarget(X.objs['${a}'],{types:['Creature']},{controller:'${p}',colors:[],types:['Instant'],sub:[],name:'x',uid:null,kws:[],isSpell:1},X).ok})()`);
  h.log('avant',ok('p1'),ok('p2'));
  h.js(`runActions([{do:'ignoreShroud',who:'targetPlayer'}],{name:'Autumn Willow',controller:'p1',srcUid:'${a}',params:{}},compute(S).X,['P:p2'],{},'z');0`);
  h.log('après',ok('p1'),ok('p2'));
  h.js(`S.turn=(S.turn||1)+1;0`);
  h.log('tour suivant',ok('p1'),ok('p2'));
  h.log('activation',h.js(`(async()=>0,JSON.stringify(S.perms.find(p=>p.uid==='${a}').card.activations[0].actions))`));
};
