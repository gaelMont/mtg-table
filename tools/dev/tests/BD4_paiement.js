// Paiement automatique : épargne les permanents utiles ensuite (Wood Elemental), sauf si le coût l'exige ; créature choisie à engager pour un coût non engagée pour le mana
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.players.forEach(p=>{Z(p.id,'hand').length=0;Z(p.id,'graveyard').length=0;});0`);
  const f1=await h.add('Forest'),f2=await h.add('Forest'),m1=await h.add('Mountain'),m2=await h.add('Mountain'),m3=await h.add('Mountain');
  const w=await h.add('Wood Elemental','hand');h.js(`window.__we=locate('${w}').e.card;0`);
  const pay=(n)=>h.js(`(()=>{PAYCTX={card:window.__we};const r=payable('p1','{3}{G}',0,compute(S).X,null,'',[]);PAYCTX=null;return r.ok+' '+(r.sources||[]).map(s=>s.name).sort().join(',')})()`);
  h.log('Wood Elemental :',pay());
  h.js(`openCheck(locate('${w}').e.card,'p1','cast',null,null,'${w}');render();doStack();resolveTop();0`);
  h.log('question :',h.js(`pick&&pick.qs?pick.qs[0].opts.length:0`),'Forêt(s) dégagée(s) proposée(s)');
  // le coût exige une Forêt : une seule est engagée
  h.js(`S.perms.forEach(p=>p.tapped=p.uid==='${m3}');0`);h.log('il faut les deux Forêts :',pay());
  h.js(`pick=null;S.stack=[];S.perms=[];0`);
  const elf=await h.add('Llanowar Elves');await h.add('Forest');
  h.log('créature à engager pour le coût, exclue :',h.js(`(()=>{PAYCTX={card:{},hard:new Set(['${elf}'])};const r=payable('p1','{G}',0,compute(S).X,null,'',[]);const r2=payable('p1','{G}{G}',0,compute(S).X,null,'',[]);PAYCTX=null;return r.sources.map(s=>s.name).join()+' / {G}{G} '+r2.ok})()`));
};
