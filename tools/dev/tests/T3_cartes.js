// Shadow of the Grave, Serra Bestiary, Shakedown Heavy (joueur défenseur) et Seraph (perte de contrôle après retour).
module.exports=async(W,h)=>{
  const hand=()=>h.js(`Z('p1','hand').map(e=>e.card.name).join()`);
  // Shadow : seule la carte défaussée ce tour revient
  await h.add('Grizzly Bears','graveyard','p1');
  const d=await h.add('Forest','hand','p1');
  h.js(`(()=>{const l=takeCard('${d}');discardMove(l,'p1')})()`);
  await h.jsa(`const c=clone(await dbCard('Shadow of the Grave'));S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',owner:'p1',src:srcOfCard(c,'p1'),srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:[],targets2:[]}],params:{},fromZone:'hand',fromHand:true});resolveTop();return 0`);
  h.log('main après Shadow',hand());
  // Serra Bestiary
  const el=await h.add('Llanowar Elves','battlefield','p1');
  await h.jsa(`const c=clone(await dbCard('Serra Bestiary'));const p=addPerm(c,'p2');p.attachedTo='${el}';render();`);
  const bl=t=>h.js(`(()=>{const X=compute(S).X;return actBlocked(X.objs['${el}'],'p1',X,false,${t})||'libre'})()`);
  h.log('avec T',bl('{tap:1}'),'| sans T',bl('{tap:0,label:"{G}: x"}'));
  h.log('attaque',h.js(`(()=>{const X=compute(S).X;return rulesOf(X,['cantAttackBlock']).some(({r,src})=>inRule(r.affects,src,'${el}',X))})()`));
  h.log('mana auto',h.js(`manaSources('p1',compute(S).X).some(x=>JSON.stringify(x).includes('${el}'))`));
  // Shakedown Heavy : le joueur défenseur choisit
  const sh=await h.add('Shakedown Heavy','battlefield','p1');await h.add('Forest','library','p1');
  const atk=ans=>h.jsa(`const c=await dbCard('Shakedown Heavy');const ab=c.abilities.find(a=>a.kind==='triggered');S.combat={attackers:{'${sh}':'p2'},blockers:{}};S.perms.find(p=>p.uid==='${sh}').tapped=true;const n=Z('p1','hand').length;const so={uid:'x'+(S.nextId++),name:c.name,controller:'p1',srcUid:'${sh}',src:srcOfCard(c,'p1'),ev:{type:'attacks',uid:'${sh}',defender:'p2'}};const A={};const X=compute(S).X;let msg;try{msg=runActions(ab.do,so,X,[],A,'k')}catch(e){const q=e.__need;A[q.key]='${ans}';msg=runActions(ab.do,so,compute(S).X,[],A,'k')}return (Z('p1','hand').length-n)+' carte(s), engagé '+!!S.perms.find(p=>p.uid==='${sh}').tapped+', au combat '+('${sh}' in S.combat.attackers)`);
  h.log('refus :',await atk('n'));h.log('accord :',await atk('y'));
  // Seraph : la créature morte revient ; perdre le contrôle de Seraph la fait sacrifier
  h.js(`S.combat=null`);
  const se=await h.add('Seraph','battlefield','p1');const vic=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`(()=>{const X=compute(S).X;dealDmg({uid:'${se}',name:'Seraph',controller:'p1',colors:['W'],types:['Creature'],kws:[]},'${vic}',4,true,X);sbas(compute(S).X);render()})()`);
  const run=(n=6)=>h.js(`(()=>{for(let i=0;i<${n}&&(S.pending.length||S.stack.length);i++){if(S.pending.length)pushPending();if(S.stack.length)resolveTop();}render()})()`);
  const bears=()=>h.js(`JSON.stringify(S.perms.filter(p=>p.card.name==='Grizzly Bears').map(p=>p.controller))`);
  run();h.log('différés',h.js(`S.delayed.map(d=>d.step).join()`),'ours',bears());
  h.js(`S.phase='main2';nextStep(false)`);run();h.log('retour',bears(),'différés',h.js(`S.delayed.map(d=>d.step).join()`));
  h.js(`removePerm('${se}','gy',compute(S).X,{});render()`);run();h.log('après départ de Seraph',bears());
};
