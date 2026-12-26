// Akoum Hellkite : 2 blessures si le terrain arrivé est une Montagne, sinon 1 ; dernière information connue (608.2h)
module.exports=async(W,h)=>{
  h.js(`S.perms.length=0;0`);
  await h.add('Akoum Hellkite','battlefield','p1');
  const go=async(n,leave)=>{const l=await h.add(n,'battlefield','p1');const v=h.js(`P_('p2').life`);
    h.js(`S.pending.length=0;emit({type:'etb',uid:'${l}'});for(const t of S.pending)t.sel=['P:p2'];pushPending();0`);
    for(let i=0;i<4&&h.js(`!!pick`);i++)h.js(`answer(['P:p2'])`);
    if(leave)h.js(`removePerm('${l}','gy',compute(S).X);0`);
    h.js(`let g=0;while(S.stack.length&&!pick&&g++<5)resolveTop();0`);h.log(n+(leave?' (partie avant résolution)':''),'blessures',v-h.js(`P_('p2').life`));};
  await go('Mountain');await go('Forest');await go('Mountain',true);
};
