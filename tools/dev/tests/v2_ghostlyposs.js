// Ghostly Possession / Fog Bank : mot-clé « prévenir toutes les blessures de combat infligées à et par » reconnu
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];0`);
  const f=await h.add('Fog Bank','battlefield','p1');
  const reps=h.js(`compute(S).X.objs['${f}'].abilities.filter(a=>a.kind==='replacement'&&a.rep?.mode==='prevent'&&a.rep.combat).length`);
  h.log('Fog Bank : remplacements de prévention de combat :',reps);
};
