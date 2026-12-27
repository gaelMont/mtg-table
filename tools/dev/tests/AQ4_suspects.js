// Suspects d'oracle : « tu peux » depuis la main, Kodama, Mythos, Kairi, Nessian Wilds Ravager, Octopus Umbra, Nahiri.
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.loop=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];pick=null;S.active='p1';S.phase='main1';S.mpool={};for(const p of S.players){p.life=20;for(const z of ['hand','graveyard','library','exile'])Z(p.id,z).length=0;}for(let i=0;i<8;i++){putCard('p1','library',{name:'Island',types:['Land']});putCard('p2','library',{name:'Island',types:['Land']});}0`);
  let choose;const vus=[];
  const drain=()=>{for(let i=0;i<20&&h.js(`!!(S.stack.length||S.pending.length||pick)`);i++){
    if(h.js(`!!pick&&!!pick.qs`)){const q=h.js(`pick.qs[pick.i]`);vus.push(q.key.split(':')[0]+(q.pickMin!=null?'/'+q.pickMin:''));h.js(`answer(${JSON.stringify(choose(q))});0`);}
    else if(h.js(`!!pick`))h.js(`const t=S.perms.find(p=>p.controller==='p2');if(t&&pick.sel)pick.sel={'0':[t.uid]};render();doStack();0`);else if(h.js(`S.pending.length`))h.js(`pushPending();0`);else h.js(`resolveTop();0`);}};
  const none=q=>q.opts?[]:q.a[q.a.length-1][0],all=q=>q.opts?q.opts.slice(0,q.pickN||1).map(o=>o[0]):q.a[0][0];
  const perms=()=>h.js(`S.perms.map(p=>p.card.name).sort().join()`);
  const etb=u=>h.js(`emit({type:'etb',uid:'${u}'},compute(S).X);0`);
  for(const [lab,ch] of [['refus',none],['accord',all]]){
    reset();choose=ch;vus.length=0;await h.add('Kodama of the East Tree');await h.add('Grizzly Bears','hand');await h.add('Llanowar Elves','hand');
    const a=await h.add('Grizzly Bears','hand');h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${a}').card,'p1','cast',null,null,'${a}');pick.autopay=false;render();doStack();0`);drain();h.log('Kodama',lab,'|',perms(),'| questions',vus.join());
    reset();choose=ch;const k=await h.add('Kona, Rescue Beastie');h.js(`S.perms[0].tapped=true;0`);await h.add('Grizzly Bears','hand');h.js(`enterStep('main2');pushPending();0`);drain();h.log('Kona',lab,'|',perms());
    reset();choose=ch;vus.length=0;const n=await h.add('Nessian Wilds Ravager');await h.add('Grizzly Bears','battlefield','p2');etb(n);drain();h.log('Nessian',lab,'| blessures des Bears',h.js(`S.perms.find(p=>p.card.name==='Grizzly Bears')?.damage||0`),'| questions',vus.join());
  }
  reset();const ka=await h.add('Kairi, the Swirling Sky');
  const T=await h.jsa(`const c=await dbCard('Kairi, the Swirling Sky');return c.abilities.find(a=>a.modes).modes[0].target.sumMvMax;`);
  const d=await h.add('Colossal Dreadmaw','battlefield','p2'),g=await h.add('Grizzly Bears','battlefield','p2');
  h.log('Kairi plafond',T,h.js(`(()=>{const t=compute(S).X.objs;return t['${d}'].mv+'+'+t['${g}'].mv;})()`));
  const may=await h.jsa(`const c=await dbCard('Octopus Umbra');return JSON.stringify(c).includes('"may":1');`);h.log('Octopus may',may);
  for(const n of ['Minion of the Mighty','Norwood Priestess','Mythos of Brokkos'])h.log(n,await h.jsa(`const c=await dbCard(${JSON.stringify(n)});return (JSON.stringify(c).match(/"optional":1/g)||[]).length;`));
  reset();choose=all;const d1=await h.add('Colossal Dreadmaw','hand');const t=await h.add('Colossal Dreadmaw','battlefield','p2');const nw=await h.add("Nahiri's Wrath",'hand');
  h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${nw}').card,'p1','cast',null,null,'${nw}');pick.x=1;pick.xs={0:['${d1}']};pick.sel={'0':['${t}']};pick.autopay=false;render();doStack();resolveTop();0`);
  h.log('Nahiri : blessures',h.js(`S.perms.find(p=>p.uid==='${t}')?.damage??'morte'`),'| main',h.js(`Z('p1','hand').length`));
};
