// Moraug : +1/+0 par attaque du tour ; un terrain en phase principale ajoute un combat qui dégage les créatures (500.8, 603.7)
module.exports=async(W,h)=>{
  await h.add('Moraug, Fury of Akoum','battlefield','p1');
  const gb=await h.add('Grizzly Bears','battlefield','p1');
  const eb=await h.add('Hill Giant','battlefield','p2');
  const pw=()=>h.js(`compute(S).X.objs['${gb}'].p+'/'+compute(S).X.objs['${gb}'].t`);
  const res=()=>{let g=0;while((h.js(`S.pending.length`)||h.js(`S.stack.length`))&&g++<6){h.js(`pushPending();0`);h.js(`resolveTop();0`);}};
  h.js(`S.active='p1';S.phase='main1';S.stack=[];S.pending=[];S.ts.atkN={};0`);
  h.log('avant attaque',await pw());
  const land=async(ph)=>{h.js(`S.phase='${ph}';S.stack=[];S.pending=[];0`);await h.jsa(`const c=await dbCard('Forest');const p=addPerm(clone(c),'p1',{enteredTurn:S.turn});emit({type:'etb',uid:p.uid},compute(S).X);return 1`);res();return h.js(`(S.addPh||[]).length`);};
  h.log('terrain en main1 : phases ajoutées',await land('main1'));
  h.js(`S.perms.find(p=>p.uid==='${gb}').tapped=true;nextStep(true);0`);const pn=h.js(`S.pending.length`);res();
  h.log('après main1 : déclencheurs en attente',pn,'; étape',h.js(`S.phase`),'; Grizzly Bears',h.js(`S.perms.find(p=>p.uid==='${gb}').tapped?'engagé':'dégagé'`),'(dégagé au début du combat ajouté)');
  h.js(`S.perms.find(p=>p.uid==='${gb}').tapped=true;S.pending=[];S.stack=[];0`);
  h.js(`nextStep(true);0`);h.log('combat ajouté, étape suivante',h.js(`S.phase`));
  h.js(`S.perms.find(p=>p.uid==='${gb}').tapped=false;0`);
  h.js(`atkSel={'${gb}':'p2'};exSel={};S.phase='attack';declareAttackers(true);0`);
  h.log('après 1re attaque',await pw());
  h.js(`S.perms.find(p=>p.uid==='${gb}').tapped=false;atkSel={'${gb}':'p2'};declareAttackers(true);0`);
  h.log('après 2e attaque',await pw());
  h.js(`S.ts.atkN={};0`);h.log('nouveau tour',await pw());
  h.js(`S.phase='main2';S.active='p2';S.stack=[];S.pending=[];S.addPh=[];0`);
  h.log('terrain pendant le tour adverse : phases ajoutées',await land('main2'));
};
