// Sage-Eye Avengers : à l'attaque, renvoie la créature ciblée si sa force est inférieure à celle d'Avengers, vérifié à la résolution (608.2b)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='combat';0`);
  const av=await h.add('Sage-Eye Avengers','battlefield','p1');
  const small=await h.add('Grizzly Bears','battlefield','p2');
  const big=await h.add('Craw Wurm','battlefield','p2');
  const equal=await h.add('Sage-Eye Avengers','battlefield','p2');
  const names=()=>h.js(`S.perms.filter(p=>p.controller==='p2').map(p=>p.card.name).sort().join(', ')+' | main p2 : '+Z('p2','hand').map(e=>e.card.name).sort().join(', ')`);
  const go=async(t)=>{
    h.js(`emit({type:'attacks',uid:'${av}',player:'p1'},compute(S).X);0`);
    const pe=h.js(`S.pending.length`);
    h.js(`const t=S.pending.find(x=>x.srcName==='Sage-Eye Avengers'&&x.src==='${av}')||S.pending[0];if(t){t.sel=['${t}'];}pushPending();resolveTop();0`);
    let n=0;while(h.js(`!!pick`)&&n++<5){h.js(`answer('yes')`);}h.log('  journal :',h.js(`(S.log||[]).slice(-2).map(x=>typeof x==='string'?x:(x.t||x.m||'')).join(' / ').slice(0,200)`));
  };
  h.log('avant',await names());
  await go(small);h.log('cible force 2 < 4 :',await names());
  await go(big);h.log('cible force 6 > 4 :',await names());
  await go(equal);h.log('cible force 4 = 4 :',await names());
};
