// Prise obligatoire : le libellé ne dit pas « jusqu'à » (Flash of Insight, 608.2c) ; une prise facultative le garde.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];for(const p of S.players)Z(p.id,'library').length=0;0`);
  for(const n of ['Forest','Island','Plains'])await h.add(n,'library','p1');
  const q=a=>h.js(`(()=>{const q=digQ(${a},'p1',Z('p1','library').slice(0,3),compute(S).X,'k',{params:{X:3}});return q.q.split('et en prend ')[1].split(' ; ')[0]+' | min '+q.pickMin+' max '+q.pickN})()`);
  await h.jsa(`const c=await dbCard('Flash of Insight');window.__a=c.spell.actions[0];return 1`);
  h.log('Flash of Insight :',q(`window.__a`));
  h.log('facultative :',q(`{...window.__a,upTo:1}`));
  h.log('deux :',q(`{...window.__a,take:2}`));
  h.log('prise variable :',q(`{...window.__a,take:{xPaid:1}}`));
};
