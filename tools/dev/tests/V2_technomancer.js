// Ruthless Technomancer : sacrifier X artefacts (X au moins 1), renvoyer une créature de force X ou moins.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const t=await h.add('Ruthless Technomancer','battlefield','p1');
  const a=await h.add('Sol Ring','battlefield','p1');const b=await h.add('Mind Stone','battlefield','p1');
  const big=await h.add('Serra Angel','graveyard','p1');const small=await h.add('Grizzly Bears','graveyard','p1');
  const zero=await h.add('Ornithopter','graveyard','p1');
  const tryIt=(x,tg)=>h.js(`openCheck(null,null,'ability','${t}',0);pick.x=${x};pick.float='{B}{B}{B}';pick.sel={'0':['Z:${tg}']};pick.xs={0:${JSON.stringify([a,b].slice(0,x))}};render();const ok=pick?pick.ok:null;const b_=document.body.cloneNode(true);b_.querySelectorAll('script').forEach(x=>x.remove());const w=(b_.textContent.match(/Illégal : [^.]*?(?=Mettre sur|\\()/)||['légal'])[0];w`);
  h.log('X=0 sur Ornithopter :',tryIt(0,zero));h.js(`pick=null;render();0`);
  h.log('X=2 sur Ange (force 4) :',tryIt(2,big));h.js(`pick=null;render();0`);
  h.log('X=2 sur Ours :',tryIt(2,small));
  h.js(`doStack();resolveTop();render();0`);
  h.log('champ',h.js(`S.perms.map(p=>p.card.name).join(', ')`),'| cimetière',h.js(`Z('p1','graveyard').map(e=>e.card.name).sort().join(', ')`));
};
