// Diabolic Servitude : la créature ramenée meurt : exil et retour de l'enchantement en main ; l'enchantement part : la créature est exilée.
module.exports=async(W,h)=>{
  const names=z=>h.js(`Z('p1','${z}').map(e=>e.card.name).sort().join(',')||'-'`);
  const bf=n=>h.js(`S.perms.filter(p=>p.card.name==='${n}').length`);
  const cast=async()=>{
    await h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Diabolic Servitude');const c=e.card;S.stack.push({uid:'s'+(S.nextId++),kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',src:e,srcUid:null,perm:null,units:[{targets:[],targets2:[]}],params:{},forced:false,thisAb:null});0`);
  };
  const go=async(t)=>{let g=0;await h.js(`resolveTop();0`);while(await h.js(`!!pick`)&&g++<6){const q=await h.js(`pick.qs[pick.i]`);await h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'yes')})`);}for(let i=0;i<4&&await h.js(`S.stack.length`);i++){await h.js(`resolveTop();0`);g=0;while(await h.js(`!!pick`)&&g++<6){const q=await h.js(`pick.qs[pick.i]`);await h.js(`answer(${JSON.stringify(q.opts?[q.opts[0][0]]:'yes')})`);}}};
  for(const scen of ['meurt','part']){
    await h.js(`S.perms=S.perms.filter(p=>p.card.name!=='Grizzly Bears'&&p.card.name!=='Diabolic Servitude');for(const z of ['hand','graveyard','exile'])Z('p1',z).splice(0);0`);
    h.log('--',scen);
    await h.add('Diabolic Servitude','battlefield','p1');
    await h.add('Grizzly Bears','graveyard','p1');
    // l'arrivée de l'enchantement déclenche la capacité
    await h.js(`const p=S.perms.find(x=>x.card.name==='Diabolic Servitude');emit({type:'etb',uid:p.uid,obj:compute(S).X.objs[p.uid]});pushPending();0`);
    await go();
    h.log('après arrivée : champ Bears',await bf('Grizzly Bears'),'cimetière',await names('graveyard'));
    if(scen==='meurt')await h.js(`const b=S.perms.find(x=>x.card.name==='Grizzly Bears');removePerm(b.uid,'gy',compute(S).X);pushPending();0`);
    else await h.js(`const s=S.perms.find(x=>x.card.name==='Diabolic Servitude');removePerm(s.uid,'gy',compute(S).X);pushPending();0`);
    await go();
    h.log('après :',scen,'| champ Bears',await bf('Grizzly Bears'),'Servitude',await bf('Diabolic Servitude'),'| main',await names('hand'),'| cimetière',await names('graveyard'),'| exil',await names('exile'));
  }
};
