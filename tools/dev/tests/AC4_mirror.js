// Mirror Box avec plusieurs noms (Spy Kit) et Mirror March : créature partie avant résolution (608.2h)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];0`);
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  const isa=await h.add('Isamaru, Hound of Konda','battlefield','p1');
  const kit=await h.add('Spy Kit','battlefield','p1');
  const box=await h.add('Mirror Box','battlefield','p1');
  const pt=u=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return o.p+'/'+o.t})()`);
  h.log('sans Spy Kit attaché : ours',pt(bear),'Isamaru',pt(isa));
  h.js(`S.perms.find(x=>x.uid==='${kit}').attachedTo='${isa}';0`);
  h.log('Isamaru équipé : ours',pt(bear),'Isamaru',pt(isa));
  // règle des légendes entre deux légendes équipées de noms différents (sans Mirror Box)
  h.js(`S.perms=S.perms.filter(x=>x.uid!=='${box}'&&x.uid!=='${bear}');0`);
  const thalia=await h.add('Thalia, Guardian of Thraben','battlefield','p1');
  const sba=()=>h.js(`sbas(compute(S).X).filter(a=>a.rule==='704.5j').length`);
  h.log('une seule équipée : règle des légendes',sba());
  const kit2=await h.add('Spy Kit','battlefield','p1');
  h.js(`S.perms.find(x=>x.uid==='${kit2}').attachedTo='${thalia}';0`);
  h.log('deux équipées : règle des légendes',sba());
  // Mirror March, l'ours quitte le champ avant la résolution
  h.js(`S.perms=[];S.stack=[];S.pending=[];let n=0;coin=()=>n++<2;0`);
  await h.add('Mirror March','battlefield','p1');
  const b2=await h.add('Grizzly Bears','battlefield','p1');
  h.js(`S.pending=[];emit({type:'etb',uid:'${b2}',obj:compute(S).X.objs['${b2}']},compute(S).X);pushPending();removePerm('${b2}','gy',compute(S).X);resolveTop();0`);
  h.log('jetons :',h.js(`S.perms.filter(p=>p.card.token).map(p=>{const o=compute(S).X.objs[p.uid];return o.name+' '+o.p+'/'+o.t+(hasKw(o,'Haste')?' célérité':'')}).join(' ; ')`));
};
