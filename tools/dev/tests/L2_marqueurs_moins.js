// Vizier of Remedies : un marqueur -1/-1 de moins (effets, arrivée, persistance, flétrissure, coût de Devoted Druid)
module.exports=async(W,h)=>{
  const drain=(want)=>h.js(`(()=>{let g=0;const ans=()=>{let n=0;while(pick&&n++<9){const q=pick.qs[pick.i];if(!q.opts){return;}const o=q.opts.find(o=>o[0]==='${want||''}'||o[1]==='${want||''}')||q.opts[0];answer([o[0]]);}};ans();pushPending();ans();while(S.stack.length&&g++<8){resolveTop();ans();pushPending();ans();}return 0})()`);
  const put=(n,pid,o)=>h.jsa(`const c=clone(await dbCard(${JSON.stringify(n)}));const p=addPerm(c,'${pid}',${JSON.stringify(o||{})});return p.uid`);
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];pick=null;S.active='p1';S.phase='main1';0`);
  const m=n=>h.js(`(S.perms.find(p=>p.card.name===${JSON.stringify(n)})?.counters||{})['-1/-1']||0`);
  const run=(n,acts)=>h.js(`const p=S.perms.find(p=>p.card.name===${JSON.stringify(n)});S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:'',card:p.card,controller:'p1',src:p.card,srcUid:p.uid,perm:null,units:[{...unitOf({actions:${JSON.stringify(acts)}},''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
  reset();await put('Grizzly Bears','p1');await put('Grizzly Bears','p2');await put('Vizier of Remedies','p1');
  const c=(pl,k,n)=>h.js(`counterReps(S.perms.find(p=>p.card.name==='Grizzly Bears'&&p.controller==='${pl}').uid,'${k}',${n},compute(S).X)`);
  h.log('2 marqueurs : le mien',c('p1','-1/-1',2),'adverse',c('p2','-1/-1',2),'zéro',c('p1','-1/-1',0),'+1/+1',c('p1','+1/+1',2));
  await h.add('Kitchen Finks','graveyard','p1');
  run('Vizier of Remedies',[{do:'returnDied',name:'Kitchen Finks',owner:'p1',ctype:'-1/-1'}]);
  h.log('persistance : Kitchen Finks revient avec',await m('Kitchen Finks'));
  await h.jsa(`const c=clone(await dbCard('Serra Angel'));c.etbCounters={'-1/-1':2};addPerm(c,'p1');return 0`);
  h.log('arrive avec 2 marqueurs :',await m('Serra Angel'));
  await put('Devoted Druid','p1');
  h.js(`const p=S.perms.find(p=>p.card.name==='Devoted Druid');p.tapped=true;const a=p.card.activations[0];payXCosts({player:'p1',srcUid:p.uid,act:a,xs:[],kind:'act'},compute(S).X);0`);
  h.log('Devoted Druid paie son coût : marqueurs',await m('Devoted Druid'));
  h.log('Devoted Druid après 2 blessures de flétrissure :',h.js(`const p=S.perms.find(p=>p.card.name==='Devoted Druid');const X=compute(S).X;dealDmg({uid:null,name:'Test',controller:'p2',kws:['wither'],colors:[],types:['Creature'],sub:[],abilities:[]},p.uid,2,false,X);(p.counters['-1/-1']||0)`));
};
