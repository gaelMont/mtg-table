// Wyll, Blade of Frontiers : un dé de plus, le plus bas ignoré (614.1a, 706.6), cumulable ; dé planaire non concerné (706.7)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  h.js(`window.__r=Math.random;let q=[];window.__q=v=>{q=v.slice()};Math.random=()=>q.length?q.shift():__r();0`);
  const roll=(sides,n)=>h.js(`__q([0.1,0.9,0.5,0.3]);rollN('p1',${n},${sides}).join()`);
  h.log('sans Wyll :',roll(20,1));
  const u=await h.add('Wyll, Blade of Frontiers','battlefield','p1');
  h.log('un Wyll, 1 dé :',roll(20,1));
  h.log('un Wyll, 2 dés :',roll(20,2));
  h.log('adversaire :',h.js(`__q([0.1,0.9]);rollN('p2',1,20).join()`));
  h.log('zéro dé :',h.js(`rollN('p1',0,20).length`));
  h.js(`S.pending=[];const so={controller:'p1',srcUid:'${u}',params:{},remembered:[]};__q([0.1,0.9]);runActions([{do:'rollDice',sides:20}],so,compute(S).X,[],{},'t1');window.__so=so;0`);
  h.log('résultat :',h.js(`__so.params.roll`),'déclenchées :',h.js(`S.pending.length`));
  h.js(`S.pending=[];__q([0,0.99]);d20('p1')`);h.log('d20 direct, déclenchées :',h.js(`S.pending.length`));
  h.js(`addPerm(clone(cardByName('Wyll, Blade of Frontiers')),'p1',{});0`);
  h.log('deux Wyll :',roll(20,2));
  h.js(`Math.random=__r;0`);
};
