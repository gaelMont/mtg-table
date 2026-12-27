// Clay Champion : marqueurs selon le mana {G}/{W} dépensé ; Civic Saber : +1/+0 par couleur de la créature équipée.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const a=await h.add('Grizzly Bears'),b=await h.add('Watchwolf');
  for(const l of ['Forest','Forest','Forest','Forest','Forest','Plains','Plains','Plains'])await h.add(l);
  const c=await h.add('Clay Champion','hand','p1');
  h.js(`const c=Z('p1','hand').find(e=>e.id==='${c}').card;openCheck(c,'p1','cast',null,null,'${c}');pick.x=4;render();doStack();0`);
  h.js(`resolveTop();0`);
  const cc=`S.perms.find(p=>p.card.name==='Clay Champion')`;
  h.js(`S.pending[0].sel=['${a}','${b}'];pushPending();resolveTop();0`);
  h.log('champion',h.js(`JSON.stringify(${cc}.counters)`),'ours',h.js(`JSON.stringify(S.perms.find(p=>p.uid==='${a}').counters)`),'loup',h.js(`JSON.stringify(S.perms.find(p=>p.uid==='${b}').counters)`));
  const s=await h.add('Civic Saber');
  h.js(`S.perms.find(p=>p.uid==='${s}').attachedTo='${b}';render();0`);
  h.log('wolf',h.js(`compute(S).X.objs['${b}'].p`));
  h.js(`S.perms.find(p=>p.uid==='${s}').attachedTo='${a}';render();0`);
  h.log('ours',h.js(`compute(S).X.objs['${a}'].p`));
};
