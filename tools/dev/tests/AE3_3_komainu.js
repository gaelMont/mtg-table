// Komainu Battle Armor : blessures de combat à un joueur, toutes ses créatures sont provoquées (équipée ou créature)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';0`);
  const k=await h.add('Komainu Battle Armor');const b=await h.add('Grizzly Bears');
  await h.add('Hill Giant','battlefield','p2');await h.add('Grizzly Bears','battlefield','p2');await h.add('Hill Giant','battlefield','p3');
  const go=src=>{h.js(`S.pending=[];S.stack=[];S.perms.forEach(p=>delete p.goadedBy);R.X=compute(S).X;emit({type:'damage',uid:'${src}',target:'P:p2',toPlayer:'p2',combat:true,n:2});0`);
    const n=h.js(`S.pending.length`);if(n)h.js(`pushPending();resolveTop();0`);
    return n+' déclencheur, provoquées : '+h.js(`S.perms.filter(p=>p.goadedBy&&p.goadedBy.p1!=null).map(p=>p.card.name+' ('+p.controller+')').sort().join(', ')`);};
  h.log('en créature',go(k));
  h.log('autre créature, non équipée',go(b));
  h.js(`S.perms.find(p=>p.uid==='${k}').attachedTo='${b}';0`);
  h.log('créature équipée',go(b));
};
