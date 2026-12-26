// Glorious Protector (exil choisi jusqu'au départ), Gilt-Leaf Winnower (F différente de E), Gandalf (porteur autre que lui), Glorious End (fin du tour puis défaite).
module.exports=async(W,h)=>{
  const run=()=>{let g=0;while(h.js(`S.stack.length`)&&g++<8){h.js(`resolveTop();0`);let k=0;while(h.js(`!!pick`)&&k++<6){const q=h.js(`pick.qs[pick.i].key`);h.js(q==='may'?`answer('yes')`:`answer(pick.qs[pick.i].opts.map(o=>o[0]).slice(0,pick.qs[pick.i].pickN||1))`);}}};
  const enter=n=>h.jsa(`const c=await dbCard(${JSON.stringify(n)});const p=addPerm(clone(c),'p1',{enteredTurn:S.turn});S.pending=[];S.stack=[];render();emit({type:'etb',uid:p.uid},compute(S).X);return p.uid`);
  const has=n=>h.js(`S.perms.filter(p=>p.card.name===${JSON.stringify(n)}).length`);
  const bears=await h.add('Grizzly Bears','battlefield','p1');
  await h.add('Serra Angel','battlefield','p1');await h.add('Hill Giant','battlefield','p2');
  const prot=await enter('Glorious Protector');
  h.js(`pushPending();0`);run();
  h.log('Protector : ours',has('Grizzly Bears'),'ange',has('Serra Angel'),'géant adverse',has('Hill Giant'));
  h.js(`removePerm('${prot}','gy',compute(S).X);pushPending();0`);run();
  h.log('après son départ : ours',has('Grizzly Bears'));
  // Winnower : cibles légales
  const legal=await h.jsa(`const c=await dbCard('Gilt-Leaf Winnower');const t=c.abilities.find(a=>a.kind==='triggered').target;const X=compute(S).X;return Object.values(X.objs).filter(o=>match(o,t,X,{controller:'p1'})).map(o=>o.name).sort().join(',')`);
  await h.add('Elvish Warrior','battlefield','p2');await h.add('Wall of Omens','battlefield','p2');
  const legal2=await h.jsa(`const c=await dbCard('Gilt-Leaf Winnower');const t=c.abilities.find(a=>a.kind==='triggered').target;const X=compute(S).X;return Object.values(X.objs).filter(o=>match(o,t,X,{controller:'p1'})).map(o=>o.name).sort().join(',')`);
  h.log('Winnower, F=E seulement :',legal||'aucune');h.log('Winnower, avec Mur (0/4) et Elfe :',legal2);
  // Gandalf
  const gan=await enter('Gandalf, Friend of the Shire');
  const hand=()=>h.js(`Z('p1','hand').length`);
  for(let i=0;i<5;i++)h.js(`putCard('p1','library',{name:'Plains',types:['Land'],abilities:[]});0`);
  for(const [lbl,u] of [['lui-même',gan],['autre',bears]]){
    const b=await h.js(`Object.values(compute(S).X.objs).find(o=>o.name==='Grizzly Bears'&&o.controller==='p1').uid`);
    const n0=hand();h.js(`S.pending=[];S.stack=[];ringTempt('p1','${lbl==='autre'?'__B':u}'.replace('__B','${b}'),compute(S).X,[]);pushPending();0`);run();
    h.log('Gandalf, porteur '+lbl+' : cartes piochées',hand()-n0);
  }
  // Glorious End
  await h.add('Glorious End','hand','p1');
  h.js(`S.pending=[];S.stack=[];S.delayed=[];S.active='p1';S.phase='main1';const e=Z('p1','hand').find(x=>x.card.name==='Glorious End');S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});Z('p1','hand').splice(Z('p1','hand').indexOf(e),1);0`);
  run();
  const lost=()=>h.js(`!!P_('p1').lost`);
  h.log('après Glorious End : étape',h.js(`S.phase`),'pile',h.js(`S.stack.length`),'perdu',lost(),'différées',h.js(`S.delayed.length`));
  h.js(`S.pending=[];enterStep('end');pushPending();0`);run();
  h.log('à la prochaine étape de fin : perdu',lost(),'(joueur actif',h.js(`S.active`)+')');
};
