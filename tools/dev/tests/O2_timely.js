// Timely Reinforcements : deux comparaisons indépendantes à la résolution (608.2c)
module.exports=async(W,h)=>{
  await h.jsa(`await dbIndex();return 0`);
  h.js(`S.perms=[];render();0`);
  await h.add('Grizzly Bears','battlefield','p2');
  const run=async(l1,l2,label)=>{
    h.js(`P_('p1').life=${l1};P_('p2').life=${l2};S.stack=[];S.pending=[];0`);
    const c=await h.add('Timely Reinforcements','hand','p1');
    h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${c}').card,'p1','cast',null,null,'${c}');render();doStack();resolveTop();0`);
    h.log(label,h.js(`'PV '+P_('p1').life+', Soldats '+S.perms.filter(p=>p.card.name==='Soldier').length`));
  };
  await run(10,20,'moins de PV et de créatures :');
  await run(20,20,'PV égaux, plus de créatures :');
};
