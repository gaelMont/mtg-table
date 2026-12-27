// Unquenchable Fury (déclenchement accordé, main du défenseur), Unnatural Moonrise (nuit + capacité accordée), Unnatural Aggression (exil de la seule créature adverse, 614.1a, 701.14b).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.effects=[];S.combat=null;S.dayNight=null;['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p,z).length=0});S.active='p1';S.phase='main1';0`);
  const run=()=>h.js(`applySBA();pushPending();for(let i=0;i<6&&S.stack.length;i++){resolveTop();applySBA();pushPending();}render();0`);
  const info=u=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return o?o.p+'/'+o.t+((o.abilities||[]).some(a=>a.name==='Trample')?' piétinement':''):'absent'})()`);
  const zone=(p,z)=>h.js(`Z('${p}','${z}').map(e=>e.card.name).join(',')||'-'`);
  const cast=(n,t1,t2)=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',srcUid:null,src:{uid:'x',name:c.name,controller:'p1',colors:c.colors,types:c.types,sub:[],super:[],kws:[]},perm:null,units:[{...unitOf(c.spell,''),targets:['${t1}'],targets2:${t2?`['${t2}']`:'[]'}}],params:{}});resolveTop();render();return 0`);

  // Fury
  reset();
  const g=await h.add('Hill Giant','battlefield','p1');
  const f=await h.jsa(`const p=addPerm(clone(await dbCard('Unquenchable Fury')),'p1');p.attachedTo='${g}';render();return p.uid`);
  for(let i=0;i<3;i++)await h.add('Forest','hand','p2');
  await h.add('Forest','hand','p1');
  const life=()=>h.js(`P_('p2').life`);
  const atk=d=>h.js(`S.pending=[];emit({type:'attacks',uid:'${g}',player:'p1',defender:'${d}'},compute(S).X);0`);
  const l0=life();atk('p2');h.js(`pushPending();0`);await h.add('Forest','hand','p2');run();
  h.log('Fury : blessures au défenseur (4 cartes à la résolution)',l0-life());
  const pw=await h.add('Jace Beleren','battlefield','p2');
  h.js(`S.perms.find(p=>p.uid==='${pw}').counters.loyalty=3;0`);
  const l1=life();atk('W:'+pw);run();
  h.log('Fury sur planeswalker : joueur',l1-life(),'loyauté',h.js(`S.perms.find(p=>p.uid==='${pw}')?.counters.loyalty`));
  h.js(`removePerm('${f}','gy',compute(S).X);0`);run();
  h.log('Fury morte : main p1',zone('p1','hand'));

  // Moonrise
  reset();
  const b=await h.add('Runeclaw Bear','battlefield','p1');
  await h.add('Forest','library','p1');
  await cast('Unnatural Moonrise',b);
  h.log('Moonrise :',h.js(`S.dayNight`),info(b));
  h.js(`S.pending=[];dealDmg(compute(S).X.objs['${b}'],'P:p2',3,true,compute(S).X);0`);run();
  h.log('blessures de combat : main p1',zone('p1','hand'));

  // Aggression
  const fight=async(theirName,label,opt)=>{reset();
    const a=await h.add('Runeclaw Bear','battlefield','p1');const t=await h.add(theirName,'battlefield','p2');
    if(opt==='illegal')h.js(`removePerm('${a}','gy',compute(S).X);0`);
    await cast('Unnatural Aggression',a,t);run();
    h.log(label,'| adverse',info(t),'| exil p2',zone('p2','exile'),'| cim p2',zone('p2','graveyard'),'| cim p1',zone('p1','graveyard'),'| exil p1',zone('p1','exile'));
    return t;};
  await fight('Runeclaw Bear','combat mortel des deux');
  const t=await fight('Hill Giant','adverse survit');
  h.js(`removePerm('${t}','gy',compute(S).X);0`);
  h.log('mort plus tard : exil p2',zone('p2','exile'),'cim p2',zone('p2','graveyard'));
  const t2=await fight('Hill Giant','ma créature illégale','illegal');
  h.js(`removePerm('${t2}','gy',compute(S).X);0`);
  h.log('mort plus tard : exil p2',zone('p2','exile'));
  reset();const a=await h.add('Runeclaw Bear','battlefield','p1');const x=await h.add('Hill Giant','battlefield','p2');const y=await h.add('Runeclaw Bear','battlefield','p2');
  h.js(`removePerm('${x}','gy',compute(S).X);0`);await cast('Unnatural Aggression',a,x);run();
  h.js(`removePerm('${y}','gy',compute(S).X);removePerm('${a}','gy',compute(S).X);0`);
  h.log('cible adverse illégale : exil p2',zone('p2','exile'),'| cim p2',zone('p2','graveyard'));
};
