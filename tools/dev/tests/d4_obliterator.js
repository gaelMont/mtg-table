// Phyrexian Obliterator : le contrôleur de la source qui lui inflige des blessures sacrifie autant de permanents
module.exports=async(W,h)=>{
  const o=await h.add('Phyrexian Obliterator','battlefield','p1');
  const b=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`S.active='p1';0`);
  const cnt=()=>h.js(`S.perms.filter(p=>p.controller==='p2').length`);
  const n0=await cnt();
  h.js(`{const X=compute(S).X;dmgBatch={};dealDmg(srcOfObj(X.objs['${b}']),'${o}',2,false,X);flushBatch(X);}0`);
  h.log('en attente',h.js(`S.pending.length+' '+S.stack.length+' '+JSON.stringify((S.pending[0]||{}).q||null)`));
  h.js(`let g=0;while((S.pending.length||S.stack.length)&&g++<8){if(S.pending.length)pushPending();else resolveTop();}0`);
  h.log('en attente apres',h.js(`S.pending.length+' '+S.stack.length+' '+JSON.stringify(S.qs?S.qs.length:null)`));
  h.log('permanents de p2 perdus',n0-await cnt());
};
