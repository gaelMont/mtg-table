// Savior of Ollenbock : s'entraîne (702.149c), exile une cible, la rend en quittant le champ de bataille
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='attack';S.turn=5;S.ts={};0`);
  const sv=await h.add('Savior of Ollenbock','battlefield','p1');
  const hg=await h.add('Hill Giant','battlefield','p1');
  const eb=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`for(const p of S.perms)p.sick=false;0`);
  h.js(`atkSel={'${sv}':'p2'};atkSel['${hg}']='p2';declareAttackers(true);pushPending();0`);
  h.log('pile après attaque :',h.js(`S.stack.length+' : '+S.stack.map(t=>t.name).join(' | ')`));
  h.js(`resolveTop();0`);
  h.log('marqueurs :',h.js(`S.perms.find(p=>p.uid==='${sv}').counters['+1/+1']||0`));
  h.log('déclencheur en attente :',h.js(`S.pending.filter(t=>t.ab.on?.event==='trains').length`));
  h.js(`S.pending.find(t=>t.ab.on?.event==='trains').sel=['${eb}'];pushPending();resolveTop();0`);
  h.log('Grizzly adverse sur le champ :',h.js(`S.perms.some(p=>p.uid==='${eb}')`),'; en exil p2 :',h.js(`Z('p2','exile').length`));
  h.js(`removePerm('${sv}','graveyard',compute(S).X);0`);
  h.js(`pushPending();for(let i=0;i<3&&S.stack.length;i++)resolveTop();0`);
  h.log('après départ : exil p2',h.js(`Z('p2','exile').length`),'; Grizzly p2 sur le champ',h.js(`S.perms.filter(p=>p.card.name==='Grizzly Bears'&&p.controller==='p2').length`));
  /* cible dans un cimetière */
  h.js(`S.perms=[];S.stack=[];S.pending=[];0`);
  const sv2=await h.add('Savior of Ollenbock','battlefield','p1');const gz=await h.add('Grizzly Bears','graveyard','p2');
  h.js(`S.pending.push({uid:'t'+(S.nextId++),srcUid:'${sv2}',controller:'p1',ab:S.perms.find(p=>p.uid==='${sv2}').card.abilities.find(a=>a.on?.event==='trains'),ev:{type:'trains',uid:'${sv2}'},src:{controller:'p1',colors:['W'],types:['Creature'],name:'Savior of Ollenbock',uid:'${sv2}',kws:[]},sel:['Z:${gz}']});pushPending();resolveTop();0`);
  h.log('cimetière p2 :',h.js(`Z('p2','graveyard').length`),'; exil p2 :',h.js(`Z('p2','exile').length`));
};
