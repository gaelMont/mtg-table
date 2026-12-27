// « Mode pas encore choisi » suivi sur un permanent qui copie la capacité (707.2, 700.2).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];pick=null;S.active='p1';S.phase='main1';0`);
  const g=await h.add('Gandalf the Grey','battlefield','p2'),b=await h.add('Grizzly Bears','battlefield','p1');
  h.js(`S.effects.push({uid:'ec',name:'Copie',label:'Copie',ts:S.nextTs++,parts:[{layer:'1a',op:'copy',of:'${g}'}],locked:['${b}'],controller:'p1',params:{},duration:'perm',src:'${b}'});render();0`);
  h.log('nom :',h.js(`compute(S).X.objs['${b}'].name`));
  h.log('copie suivie :',h.js(`useModes('${b}',[1]);JSON.stringify(usedModes('${b}'))`),'| original intact :',h.js(`JSON.stringify(usedModes('${g}'))`));
};
// 903.9b lors d'un déplacement manuel (bouton « Piocher » d'un commandant dans la bibliothèque)
const prev=module.exports;module.exports=async(W,h)=>{await prev(W,h);
  h.js(`S.perms=[];pick=null;Z('p1','library').length=0;Z('p1','hand').length=0;Z('p1','command').length=0;0`);
  const id=await h.add('Grizzly Bears','library','p1');
  h.js(`const e=locate('${id}').e;e.card={...e.card,isCommander:true};delete e.cmdPrompt;render();const b=document.createElement('button');b.dataset.act='zdraw';b.dataset.p='p1';document.body.appendChild(b);b.click();b.remove();0`);
  h.log('question :',h.js(`pick&&pick.qs?pick.qs[pick.i].q:'aucune'`));
  h.js(`if(pick)answer(['cmd']);0`);
  h.log('main',h.js(`Z('p1','hand').length`),'| commandement',h.js(`Z('p1','command').map(e=>e.card.name).join()`));
};
