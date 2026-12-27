// Idol of Endurance : exil des créatures de VM 3 ou moins jusqu'au départ (610.3), un seul sort de créature gratuit
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';S.turn=3;Z('p1','graveyard').length=0;0`);
  await h.add('Grizzly Bears','graveyard');await h.add('Llanowar Elves','graveyard');await h.add('Craw Wurm','graveyard');await h.add('Shock','graveyard');
  const names=z=>h.js(`Z('p1','${z}').map(e=>e.card.name).join(',')`);
  const run=`(()=>{let g=0;while((S.pending.length||S.stack.length)&&g++<10){if(S.pending.length){pushPending();continue;}resolveTop();}render();return 0})()`;
  const uid=await h.add('Idol of Endurance');
  h.js(`emit({type:'etb',uid:'${uid}'},compute(S).X);0`);h.js(run);
  h.log('cimetière:',names('graveyard'),'| exil:',names('exile'));
  const act=()=>{h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${uid}');const e=p.card.activations[0];S.stack.push({uid:'so'+(S.nextId++),kind:'ability',name:p.card.name,text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:e});return 0})()`);h.js(run);};
  act();
  const can=()=>h.js(`Z('p1','exile').map(e=>e.card.name+':'+[permission(e.card,e.id,'exile','p1')].flat().filter(Boolean).map(x=>(x.free?'gratuit':'payant')+(x.onceEm?' (une fois)':'')).join('+')).join(' ; ')`);
  try{h.log('permission:',can());}catch(e){h.log('err',e.message);}
  h.js(`(()=>{const e=Z('p1','exile').find(x=>x.card.name==='Grizzly Bears');const P=permission(e.card,e.id,'exile','p1');const em=[P].flat().find(x=>x&&x.onceEm)?.onceEm;S.emblems=S.emblems.filter(x=>x!==em);return 0})()`);
  h.log('après usage (une fois) :',can());
  h.js(`removePerm('${uid}','gy',compute(S).X);render();0`);
  h.log('Idole partie | cimetière:',names('graveyard'),'| exil:',names('exile')||'vide');
};
