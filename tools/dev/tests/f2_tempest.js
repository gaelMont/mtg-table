// Deadly Tempest : chaque joueur perd autant de PV que de créatures qu'il contrôlait détruites ainsi (indestructible : non comptée ; créature volée : compte pour son contrôleur).
module.exports=async(W,h)=>{
  await h.add('Deadly Tempest','hand','p1');
  await h.add('Grizzly Bears','battlefield','p1');
  await h.add('Grizzly Bears','battlefield','p1');
  const stolen=await h.add('Grizzly Bears','battlefield','p1');
  await h.js(`S.perms.find(p=>p.uid===${JSON.stringify(stolen)}).controller='p2';render();`);
  await h.add('Darksteel Colossus','battlefield','p2');
  const pv=async()=>[await h.js(`P_('p1').life`),await h.js(`P_('p2').life`)];
  const b=await pv();
  await h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Deadly Tempest');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
  const a=await pv();
  h.log('Grizzly Bears restants',await h.js(`S.perms.filter(p=>p.card.name==='Grizzly Bears').length`),'| Darksteel Colossus (indestructible) reste',await h.js(`S.perms.some(p=>p.card.name==='Darksteel Colossus')`));
  h.log('PV perdus p1',b[0]-a[0],'p2',b[1]-a[1]);
};
