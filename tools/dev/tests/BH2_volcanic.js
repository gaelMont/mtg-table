// Volcanic Offering : quatre cibles dont deux choisies par un adversaire ; même objet choisi deux fois permis
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const l1=await h.add('Wasteland','battlefield','p2');
  const l2=await h.add('Reliquary Tower','battlefield','p2');
  const basic=await h.add('Forest','battlefield','p2');
  const c1=await h.add('Grizzly Bears','battlefield','p2');
  const big=await h.add('Ancient Brontodon','battlefield','p2');
  const run=async(a,b,c,d)=>{const id=await h.add('Volcanic Offering','hand','p1');h.js(`S.stack=[];S.pending=[];const l=locate('${id}');openCheck(l.e.card,'p1','cast',null,null,'${id}');pick.sel={'0':['${a}'],'0b':['${b}'],'1':['${c}'],'1b':['${d}']};doStack();resolveTop({});render();0`);};
  const bf=()=>h.js(`S.perms.map(p=>p.card.name).join(', ')`);
  await run(l1,l2,c1,big);h.log('quatre cibles :',bf());h.log('dégâts Brontodon :',h.js(`S.perms.find(p=>p.uid==='${big}')?.damage||0`));
  h.js(`S.perms.forEach(p=>p.damage=0);0`);
  const l3=await h.add('Wasteland','battlefield','p2');
  await run(l3,l3,big,big);h.log('mêmes cibles deux fois (14 blessures) :',bf());
};
