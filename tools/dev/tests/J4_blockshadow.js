// « peut bloquer les créatures avec l'ombre » (702.28b, 609.4)
module.exports=async(W,h)=>{
  const att=await h.add('Dauthi Slayer','battlefield','p1');
  for(const n of ['Wall of Diffusion','Heartwood Dryad','Aetherflame Wall','Grizzly Bears']){
    const u=await h.add(n,'battlefield','p2');
    h.log(n,h.js(`(()=>{const X=compute(S).X;return canBlock(S.perms.find(p=>p.uid==='${u}'),X.objs['${u}'],X.objs['${att}'],X).length===0})()`));
  }
  const bears=await h.add('Grizzly Bears','battlefield','p1');
  const w=h.js(`S.perms.find(p=>p.card.name==='Wall of Diffusion').uid`);
  h.log('mur contre ours',h.js(`(()=>{const X=compute(S).X;return canBlock(S.perms.find(p=>p.uid==='${w}'),X.objs['${w}'],X.objs['${bears}'],X).length===0})()`));
};
