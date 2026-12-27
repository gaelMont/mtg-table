// Archange de la discorde : guerre ou paix, +3/+0 ou +0/+3 (614.12, 607.2a).
module.exports=async(W,h)=>{
  await h.add('Grizzly Bears','battlefield','p1');await h.add('Grizzly Bears','battlefield','p2');
  const u=await h.add('Archangel of Strife','battlefield','p1');
  h.js(`enterWithChoices(S.perms.find(p=>p.uid===${JSON.stringify(u)}),compute(S).X)`);
  const ans=['war','peace','war','peace'];
  for(let i=0;i<4;i++){const q=h.js(`pick?.qs[0].q||null`);if(!q)break;h.log(q);h.js(`const P=pick;pick=null;P.done({wp:'${ans[i]}'})`);}
  h.log(h.js(`const X=compute(S).X;Object.values(X.objs).filter(o=>/Grizzly|Archangel/.test(o.name)).map(o=>o.name+' '+o.controller+' '+o.p+'/'+o.t).join(' | ')`));
};
