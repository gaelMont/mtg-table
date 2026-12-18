// Mots-clés « HIDDEN » accordés : Frost Breath (502.3), Goblin Heelcutter (509.1b), P/T échangées (613.4d), doit être bloquée (509.1c)
module.exports=async(W,h)=>{
  const cast=(name,tg)=>h.js(`const e=Z('p1','hand').find(x=>x.card.name===${JSON.stringify(name)});const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:${JSON.stringify(tg)},targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
  const tp=u=>h.js(`S.perms.find(p=>p.uid==='${u}').tapped`);
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.effects=[];S.active='p1';S.phase='main1';S.turn=3;0`);
  // Frost Breath
  const g=await h.add('Grizzly Bears','battlefield','p2');
  await h.add('Frost Breath','hand','p1');
  cast('Frost Breath',[g]);
  h.log('Frost Breath : ours engagé',await tp(g));
  h.js(`S.turn=4;S.active='p2';enterStep('untap');0`);
  h.log('1er dégagement de p2 : engagé',await tp(g),'; effets',h.js(`S.effects.length`));
  h.js(`S.turn=6;S.active='p2';enterStep('untap');0`);
  h.log('2e dégagement de p2 : engagé',await tp(g));
  // Goblin Heelcutter
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.effects=[];S.active='p1';S.phase='attack';S.turn=7;0`);
  const hc=await h.add('Goblin Heelcutter','battlefield','p1'),b=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`S.perms.forEach(p=>{p.summoningSick=false;p.enteredTurn=1});0`);
  h.js(`atkSel={'${hc}':'p2'};declareAttackers(true);0`);
  h.js(`pushPending();S.stack[0].units[0].targets=['${b}'];resolveTop({});0`);
  const cb=()=>h.js(`(()=>{const X=compute(S).X;blkSel={'${b}':'${hc}'};return blockIssues(X).length?'illégal':'légal'})()`);
  h.log('Heelcutter attaque : le Grizzly ciblé bloque',cb());
  // P/T échangées (Transmutation) : Craw Wurm 6/4 devient 4/6 (613.4d)
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.effects=[];S.active='p1';S.phase='main1';S.turn=9;0`);
  const w=await h.add('Craw Wurm','battlefield','p2');
  const pt=()=>h.js(`(()=>{const o=compute(S).X.objs['${w}'];return o.p+'/'+o.t})()`);
  h.log('Craw Wurm avant',pt());
  await h.add('Transmutation','hand','p1');
  cast('Transmutation',[w]);
  h.log('après Transmutation',pt());
  // doit être bloquée (Emergent Growth) puis toutes les créatures (Taunting Challenge) : 509.1c
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.effects=[];S.active='p1';S.phase='attack';S.turn=11;0`);
  const a=await h.add('Grizzly Bears','battlefield','p1'),d1=await h.add('Hill Giant','battlefield','p2'),d2=await h.add('Hill Giant','battlefield','p2');
  h.js(`S.perms.forEach(p=>{p.summoningSick=false;p.enteredTurn=1});0`);
  await h.add('Emergent Growth','hand','p1');
  cast('Emergent Growth',[a]);
  h.js(`atkSel={'${a}':'p2'};declareAttackers(true);0`);
  const iss=(sel)=>h.js(`(()=>{const X=compute(S).X;blkSel=${sel};return blockIssues(X).length?'illégal':'légal'})()`);
  h.log('Emergent Growth : aucun bloqueur',iss('{}'),'; un bloqueur',iss(`{'${d1}':'${a}'}`));
  h.js(`S.effects=[];0`);
  await h.add('Taunting Challenge','hand','p1');
  cast('Taunting Challenge',[a]);
  h.log('Taunting Challenge : un seul bloqueur',iss(`{'${d1}':'${a}'}`),'; les deux',iss(`{'${d1}':'${a}','${d2}':'${a}'}`));
};
