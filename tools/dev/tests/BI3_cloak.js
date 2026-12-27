// Vannifar : camoufler une carte de la main (701.58), garde {2}, retournement ; marqueurs sur les créatures incolores
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='bcombat';for(const p of S.players)for(const z in p.zones)p.zones[z]=[];0`);
  const v=await h.add('Vannifar, Evolved Enigma','battlefield','p1');
  await h.add('Grizzly Bears','hand','p1');
  const run=i=>h.js(`const so={controller:'p1',srcUid:'${v}',name:'Vannifar',params:{}};const md=S.perms.find(p=>p.uid==='${v}').card.abilities[0].modes[${i}];const X=compute(S).X;runActions(md.actions,so,X,md.affects?Object.values(X.objs).filter(o=>match(o,md.affects,X,{src:'${v}',controller:'p1'})).map(o=>o.uid):[],{},'x${i}');render();0`);
  run(0);
  const st=()=>h.js(`const p=S.perms.find(p=>p.uid!=='${v}');const o=compute(S).X.objs[p.uid];o.p+'/'+o.t+' couleurs='+o.colors.length+' '+o.abilities.map(a=>a.name).join()+' coût='+(p.turnUp?.mana||'aucun')`);
  h.log('camouflée :',st(),'main',h.js(`Z('p1','hand').length`));
  run(1);h.log('marqueurs incolores :',st(),'; Vannifar',h.js(`JSON.stringify(S.perms.find(p=>p.uid==='${v}').counters||{})`));
  h.js(`runActions([{do:'turnFace',up:1,to:'self'}],{controller:'p1',srcUid:S.perms.find(p=>p.uid!=='${v}').uid,name:'t',params:{}},compute(S).X,[],{},'u');render();0`);
  h.log('retournée :',st());
};
