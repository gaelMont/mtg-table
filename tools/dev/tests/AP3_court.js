// Court of Ire : 2 blessures, ou 7 si tu es le monarque à la résolution.
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.active='p1';S.phase='upkeep';S.monarch=null;render();0`);
  const run=()=>{for(let i=0;i<8&&h.js(`!!(S.pending.length||S.stack.length)`);i++)h.js(`if(S.pending.length){S.pending[0].sel=['P:p2'];pushPending();}else resolveTop();render();0`);};
  const u=await h.add('Court of Ire','battlefield','p1');
  const up=(lab)=>{const a=h.js(`P_('p2').life`);h.js(`emit({type:'step',step:'upkeep',player:'p1'},compute(S).X);render();0`);run();h.log(lab,':',a-h.js(`P_('p2').life`));};
  h.js(`S.pending=[];emit({type:'etb',uid:'${u}'},compute(S).X);render();0`);run();
  h.log('monarque',h.js(`S.monarch`));
  up('monarque');
  h.js(`S.monarch='p2';0`);up('pas monarque');
};
