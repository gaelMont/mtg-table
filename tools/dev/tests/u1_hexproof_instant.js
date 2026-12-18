// « Hexproof Instant » (forme Forge) = défense talismanique contre les instantanés (702.11d) : Elenda, Saint of Dusk.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;0`);
  const E=await h.add('Elenda, Saint of Dusk','battlefield','p1');
  const t=(isSp,types,colors)=>h.js(`(()=>{const X=compute(S).X;const r=legalTarget(X.objs['${E}'],null,{u:'zz',controller:'p2',isSpell:${isSp},types:${JSON.stringify(types)},colors:${JSON.stringify(colors)},name:'Src',sub:[]},X);return r.ok?'ciblable':'non ciblable'})()`);
  h.log('instantane adverse :',t(true,['Instant'],['R']));
  h.log('rituel adverse :',t(true,['Sorcery'],['R']));
  h.log('capacite de creature adverse :',t(false,['Creature'],['R']));
};
