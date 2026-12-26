// Riku (modes choisis du sort, 700.2), Riftsweeper (carte exilée face visible, 400.7), Rielle (premier lot de défausses du tour, 603.2c).
module.exports=async(W,h)=>{
  const clr=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p,z).length=0});0`);
  const run=`for(let i=0;i<8&&(S.stack.length||S.pending.length);i++){pushPending();if(S.stack.length)resolveTop();}`;
  clr();await h.add('Riku of Many Paths');for(let i=0;i<3;i++)await h.add('Forest','library');
  const cast=(n)=>h.js(`S.stack=[];S.pending=[];emit({type:'cast',player:'p1',card:{name:'x',types:['Instant'],colors:[],abilities:[]},nModes:${n}},compute(S).X);S.pending.length`);
  h.log('sort non modal :',cast(0),'; modal :',cast(2));
  h.log('max/min :',h.js(`chN(S.pending[0])+'/'+chMn(S.pending[0])`));
  h.js(`S.pending[0].modeSet=[1,2];${run};0`);
  h.log('deux modes :',h.js(`(()=>{const p=S.perms.find(q=>q.card.name==='Riku of Many Paths');return (p.counters['+1/+1']||0)+' marqueur, piétinement='+hasKw(compute(S).X.objs[p.uid],'Trample')+', oiseaux='+(S.perms.length-1)})()`));
  cast(1);h.js(`S.pending[0].modeSet=[];${run};0`);h.log('aucun mode :',h.js(`S.perms.length-1`));

  clr();await h.add('Forest','exile','p2');await h.add('Grizzly Bears','exile','p2');
  h.js(`const [a,b]=Z('p2','exile');a.faceDown=true;b.suspended=true;b.time=3;0`);
  await h.add('Riftsweeper');
  h.log('cibles :',h.js(`candidates({zone:['exile'],filter:{},faceUp:1},compute(S).X).map(o=>o.name.split(' (')[0]).join(',')`));
  h.js(`emit({type:'etb',uid:S.perms[0].uid},compute(S).X);${run};0`);
  h.log('après :',h.js(`Z('p2','library').map(e=>e.card.name+' suspendue='+!!e.suspended+' temps='+(e.time||0)).join(',')+' ; exil='+Z('p2','exile').length`));

  clr();await h.add('Rielle, the Everwise');for(let i=0;i<9;i++)await h.add('Forest','library');
  const disc=async()=>{for(let i=0;i<2;i++)await h.add('Grizzly Bears','hand');
    h.js(`S._zb=(S._zb||0)+1;for(const e of Z('p1','hand').filter(e=>e.card.name==='Grizzly Bears')){moveEntry(takeCard(e.id),'graveyard');discardEv('p1',e.card);}${run};0`);return h.js(`Z('p1','hand').length`);};
  h.js(`S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};0`);
  h.log('2 défaussées, main :',await disc());h.log('encore, main :',await disc());

  clr();await h.add('Riku of Many Paths');await h.add('Izzet Charm','hand');for(let i=0;i<3;i++)await h.add('Island','library');
  h.js(`S.prio=S.active='p1';const e=Z('p1','hand')[0];openCheck(e.card,'p1','cast',null,null,e.id);pick.modeSel=[2];render();S.free=1;doStack();0`);
  h.log('lancement réel :',h.js(`S.stack.map(x=>x.kind).join(',')+' | en attente '+S.pending.map(t=>t.srcName+' '+chN(t)).join(',')`));

  // défausse de nettoyage (514.1) : elle déclenche aussi Rielle
  clr();await h.add('Rielle, the Everwise');for(let i=0;i<9;i++)await h.add('Forest','library');for(let i=0;i<9;i++)await h.add('Forest','hand');
  h.js(`S.turn++;S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};S.active='p1';enterStep('cleanup');pick.done({hs:Z('p1','hand').slice(0,2).map(e=>e.id)});pick=null;${run};0`);
  h.log('nettoyage, main :',h.js(`Z('p1','hand').length`));
};
