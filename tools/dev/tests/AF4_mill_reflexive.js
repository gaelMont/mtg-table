// AF4 : « mill N cards. When you do » : la réflexive exige le coût payé en entier (118.12, 118.3, 701.17b).
module.exports=async(W,h)=>{
  for(const n of [5,4,2,0]){h.js(`S=fresh();pick=null;Z('p1','library').length=0;render();0`);
    for(let i=0;i<n;i++)await h.add('Grizzly Bears','library','p1');await h.add('Grizzly Bears','battlefield','p2');
    const bear=h.js(`S.perms[0].uid`);const u=await h.add("Kraven's Last Hunt",'battlefield','p1');h.js(`S.pending=[];emit({type:'chapter',uid:'${u}',n:1},compute(S).X);render();0`);
    const step=()=>h.js(`for(const t of S.pending)t.sel=['${bear}'];pushPending();if(S.stack.length)resolveTop();render();0`);step();const refl=h.js(`S.pending.length`);step();
    h.log('bibliothèque',n,': meulées',h.js(`Z('p1','graveyard').length`),'réflexive',refl,'ours blessé ou mort',h.js(`!S.perms.some(p=>p.card.name==='Grizzly Bears'&&p.controller==='p2')||S.perms.some(p=>p.damage>0)`));}
};
