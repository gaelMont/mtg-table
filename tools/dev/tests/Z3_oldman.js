// Old Man of the Sea : contrôle tant qu'il reste engagé et que la force volée ne dépasse pas la sienne (611.2b).
module.exports=async(W,h)=>{
  let om,t;
  const setup=async(victim)=>{h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.effects=[];S.combat=null;S.active='p1';S.phase='main1';S.turn=5;0`);
    om=await h.add('Old Man of the Sea','battlefield','p1');t=await h.add(victim,'battlefield','p2');h.js(`S.perms.forEach(p=>p.enteredTurn=1);render();0`);};
  const act=()=>h.js(`openCheck(null,null,'ability','${om}',0);pick.sel[0]=['${t}'];render();pick.valid`);
  const pump=n=>h.js(`S.perms.find(p=>p.uid==='${t}').counters['+1/+1']=${n};render();sbas(compute(S).X);render();0`);
  const ctl=()=>h.js(`compute(S).X.objs['${t}'].controller`);
  const go=()=>h.js(`doStack();resolveTop();render();0`);
  await setup('Grizzly Bears');h.log('ours ciblable',act());go();h.log('volé',ctl());
  pump(1);h.log('force 3 > 2 :',ctl());pump(0);h.log('force revenue :',ctl());
  await setup('Grizzly Bears');act();go();h.js(`S.perms.find(p=>p.uid==='${om}').tapped=false;sbas(compute(S).X);render();0`);h.log('Old Man dégagé :',ctl());
  await setup('Hill Giant');h.log('force 3 ciblable',act());
  await setup('Grizzly Bears');act();h.js(`doStack();0`);pump(1);h.js(`resolveTop();render();0`);h.log('gonflé avant résolution :',ctl());pump(0);h.log('puis réduit :',ctl());
  await setup('Grizzly Bears');act();h.js(`doStack();const p=S.perms.find(p=>p.uid==='${om}');p.tapped=false;sbas(compute(S).X);p.tapped=true;render();resolveTop();render();0`);h.log('dégagé puis réengagé avant résolution :',ctl());
};
