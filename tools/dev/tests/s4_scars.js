// Scars of the Veteran : prévient 7 blessures, puis un marqueur +0/+1 par blessure prévenue au début de la prochaine étape de fin (615.7)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];pick=null;S.active='p1';S.phase='main2';S.turn=5;S.ts={};0`);
  const gb=await h.add('Grizzly Bears','battlefield','p1');
  await h.add('Scars of the Veteran','hand','p1');
  h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Scars of the Veteran');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['${gb}']}]});resolveTop();0`);
  h.log('capacité différée :',h.js(`S.delayed.length+' num '+(S.delayed[0]?.num)`));
  h.js(`const X=compute(S).X;dealDmg({name:'Test',controller:'p2',colors:[],types:['Instant'],kws:[]},'${gb}',3,false,X);0`);
  h.log('après 3 blessures : dégâts',h.js(`S.perms.find(p=>p.uid==='${gb}').damage||0`),'; différé num',h.js(`S.delayed[0]?.num`));
  h.js(`const X=compute(S).X;dealDmg({name:'Test',controller:'p2',colors:[],types:['Instant'],kws:[]},'${gb}',6,false,X);0`);
  h.log('après 6 de plus : dégâts',h.js(`S.perms.find(p=>p.uid==='${gb}').damage||0`),'; différé num',h.js(`S.delayed[0]?.num`));
  h.log('marqueurs avant la fin du tour :',h.js(`JSON.stringify(S.perms.find(p=>p.uid==='${gb}').counters)`));
  h.js(`fireDelayed('end');pushPending();for(let i=0;i<3&&S.stack.length;i++)resolveTop();0`);
  h.log('marqueurs après l\'étape de fin :',h.js(`JSON.stringify(S.perms.find(p=>p.uid==='${gb}').counters)`),'; endurance',h.js(`compute(S).X.objs['${gb}'].t`),'; différés restants',h.js(`S.delayed.length`));
};
