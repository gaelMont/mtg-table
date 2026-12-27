// Polukranos (prévention totale, évasion, combat), Plasm Capture (mana différé), Plargg and Nassari, Phyrexian Unlife
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.delayed=[];S.loop=null;pick=null;for(const p of S.players){for(const z of Object.keys(p.zones))p.zones[z]=[];p.life=40;p.poison=0;p.lost=false;}S.over=null;S.winner=null;S.active='p1';S.phase='main1';shuffleLib=function(){};0`);
  const ans=(v)=>h.js(`let n=0;while(pick&&n++<9){const q=pick.qs[pick.i];const O=q.opts||q.a||[];answer(q.split?(${v||'null'}||Array.from({length:q.total},()=>q.split[0])):q.pickN?O.slice(0,q.pickN).map(o=>o[0]):[${v?`(${v})[pick.i]??`:''}(O[0]&&O[0][0])]);}0`);
  const dmg=(src,tgt,n,c)=>h.js(`const X=compute(S).X;const m=dealDmg({uid:'${src}',name:'src',controller:'p2',colors:[],types:['Creature'],kws:[]},'${tgt}',${n},${c},X);render();m`);
  // Polukranos
  reset();let pk=await h.add('Polukranos, Unchained','battlefield','p1');
  const ctr=()=>h.js(`(S.perms.find(p=>p.uid==='${pk}')||{counters:{}}).counters['+1/+1']||0`);
  h.log('polu entre',ctr());dmg('x',pk,2,false);h.log('2 blessures ->',ctr(),h.js(`S.perms.find(p=>p.uid==='${pk}').damage||0`));
  dmg('x',pk,9,false);h.log('9 blessures ->',ctr(),'; en jeu',h.js(`S.perms.some(p=>p.uid==='${pk}')`));
  reset();await h.jsa(`const c=await dbCard('Polukranos, Unchained');addPerm(c,'p1',{way:'escape'});return 0`);
  h.log('évadé :',h.js(`S.perms[0].counters['+1/+1']`));
  reset();pk=await h.add('Polukranos, Unchained','battlefield','p1');const bear=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`const X=compute(S).X;const so={controller:'p1',srcUid:'${pk}',name:'Polu',params:{},remembered:[]};runActions([{do:'fight',a:'self',b:'target'}],so,X,['${bear}'],{},'f');render();0`);
  h.log('combat :',ctr(),'marqueurs ; ours',h.js(`S.perms.some(p=>p.uid==='${bear}')`));
  // Unlife
  reset();await h.add('Phyrexian Unlife','battlefield','p1');const P=()=>h.js(`P_('p1').life+' PV '+(P_('p1').poison||0)+' poison, perdu '+!!P_('p1').lost`);
  h.js(`P_('p1').life=3;0`);h.js(`dmgBatch={};const X=compute(S).X;for(let i=0;i<2;i++)dealDmg({name:'a',controller:'p2',colors:[],types:[],kws:[]},'P:p1',5,true,X);flushBatch(X);render();0`);h.log('simultané à 3 PV:',P());
  dmg('x','P:p1',4,false);h.log('ensuite 4 :',P());
  h.js(`P_('p1').poison=10;render();0`);h.log('10 poison :',P());
  // Plasm Capture
  reset();await h.add('Plasm Capture','hand','p1');await h.add('Grizzly Bears','hand','p2');
  h.js(`const t=Z('p2','hand')[0];takeCard(t.id);S.stack.push({uid:'T',kind:'spell',name:t.card.name,card:t.card,controller:'p2',src:t,units:[],params:{}});const e=Z('p1','hand')[0];takeCard(e.id);S.stack.push({uid:'P',kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['S:T'],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);h.log(h.js(`pick?pick.qs[0].q:toast||''`));ans();
  h.log('plasm : pile',h.js(`S.stack.length`),'différés',h.js(`S.delayed.length`));
  h.js(`fireDelayed('main1');pushPending();0`);ans();h.js(`resolveTop();0`);ans(`['U','G']`);
  h.log('mana :',h.js(`JSON.stringify(poolOf('p1'))`));
  // Plargg and Nassari
  reset();await h.add('Plargg and Nassari','battlefield','p1');
  for(const n of ['Grizzly Bears','Forest'])await h.add(n,'library','p1');for(const n of ['Forest','Lightning Bolt','Island'])await h.add(n,'library','p2');
  h.js(`enterStep('upkeep');pushPending();0`);ans();h.log('pile',h.js(`S.stack.map(x=>x.name).join()+' | pend '+S.pending.length+' | '+S.phase`));h.js(`resolveTop();0`);ans();
  h.log('exil p1',h.js(`Z('p1','exile').map(e=>e.card.name).join()`),'; p2',h.js(`Z('p2','exile').map(e=>e.card.name).join()`));
  h.log('boucle',h.js(`S.loop?S.loop.kind+' n='+S.loop.n+' lançables '+S.loop.castable.map(i=>locate(i).e.card.name).join()+' choisi '+(S.loop.notChosen||[]).map(i=>locate(i)?.e.card.name).join():'aucune'`));
  const bolt=h.js(`S.loop.castable[0]`);
  h.log('lanceur',h.js(`zCaster(locate('${bolt}'))`));
  h.js(`const l=locate('${bolt}');openCheck(l.e.card,zCaster(l),'cast',null,null,'${bolt}');0`);
  h.log(h.js(`pick?[pick.player,pick.mode].join():'pas de choix: '+toast`));
};
