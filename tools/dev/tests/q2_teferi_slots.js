// Teferi, Who Slows the Sunset : +1 avec jusqu'à une cible de chaque sorte (artefact, créature, terrain) ; dégage les siens, engage les autres, gagne 2 PV
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';P_('p1').life=20;0`);
  const tf=await h.add('Teferi, Who Slows the Sunset','battlefield','p1');
  const mine=await h.add('Sol Ring','battlefield','p1');
  const bear=await h.add('Grizzly Bears','battlefield','p2');
  const land=await h.add('Forest','battlefield','p2');
  const land2=await h.add('Forest','battlefield','p2');
  h.js(`S.perms.find(p=>p.uid==='${mine}').tapped=true;0`);
  const why=ids=>h.js(`tcWhy({slots:['Artifact','Creature','Land']},${JSON.stringify(ids)},[],[],compute(S).X)||'ok'`);
  h.log('artefact+créature+terrain :',await why([mine,bear,land]));
  h.log('deux terrains :',await why([land,land2]));
  h.log('deux créatures :',await why([bear,bear]));
  h.js(`const p=S.perms.find(x=>x.uid==='${tf}');const e=p.card.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'Teferi',text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:['${mine}','${bear}','${land}'],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
  const t=u=>h.js(`!!S.perms.find(p=>p.uid==='${u}').tapped`);
  h.log('Sol Ring engagé',await t(mine),'| Ours engagé',await t(bear),'| Forêt ciblée engagée',await t(land),'| autre Forêt engagée',await t(land2),'| PV',h.js(`P_('p1').life`));
};
