// Brain in a Jar : le marqueur posé compte, éphémère/rituel de valeur égale lancé gratuitement ; LKI si parti (rulings 2016-04-08)
module.exports=async(W,h)=>{
  const br=await h.add('Brain in a Jar','battlefield','p1');
  await h.add('Lightning Bolt','hand','p1');
  await h.add('Divination','hand','p1');
  await h.add('Grizzly Bears','hand','p1');
  h.js(`S.active='p2';S.phase='upkeep';S.stack=[];0`);
  const act=(i,leave)=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${br}');p.tapped=false;S.loop=null;poolAdd('p1','C','',3);openCheck(p.card,'p1','ability',p.uid,${i});render();doStack();pick=null;${leave?`removePermL('${br}','graveyard',R.X);render();`:''}if(S.stack.length)resolveTop();render();const L=S.loop;return L?L.castable.map(id=>locate(id).e.card.name).join()||'(rien)':'pas de lancement'})()`);
  h.log('1 marqueur :',act(0));
  h.log('2e fois :',act(0));
  h.log('marqueurs',h.js(`S.perms.find(x=>x.uid==='${br}').counters.charge`));
};
const base=module.exports;
module.exports=async(W,h)=>{
  await base(W,h);
  h.js(`Z('p1','hand').length=0;S.stack=[];S.loop=null;0`);
  const br=await h.add('Brain in a Jar','battlefield','p1');
  const bg=await h.add('Bonecrusher Giant','hand','p1');
  await h.add('Divination','hand','p1');
  const lancer=()=>h.js(`(()=>{const L=S.loop;return L?L.castable.map(id=>locate(id).e.card.name).join()||'(rien)':'pas de lancement'})()`);
  const act=(leave)=>{h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${br}');p.tapped=false;S.loop=null;poolAdd('p1','C','',3);openCheck(p.card,'p1','ability',p.uid,0);render();doStack();pick=null;${leave?`removePermL('${br}','graveyard',R.X);render();`:''}if(S.stack.length)resolveTop();render();return 0})()`);return lancer();};
  h.js(`S.perms.find(x=>x.uid==='${br}').counters.charge=1;0`);
  h.log('2 marqueurs, carte à aventure :',act());
  h.log('face créature :',h.js(`(()=>{const c=locate('${bg}').e.card;toast='';openCheck(c,'p1','cast',null,null,'${bg}');const r=pick?'ouvert':'refusé';pick=null;return r})()`));
  h.log('aventure :',h.js(`(()=>{const c=locate('${bg}').e.card;openCheck(c,'p1','cast',null,null,'${bg}',1);const r=pick?pick.card.name+' coût '+(costOf(pick)||'{0}'):'refusé';pick=null;return r})()`));
  h.js(`S.loop=null;const p=S.perms.find(x=>x.uid==='${br}');p.counters.charge=3;0`);
  h.log('quitte le champ avec 3 marqueurs (LKI) :',act(true));
  const br2=await h.add('Brain in a Jar','battlefield','p1');
  h.js(`S.loop=null;S.stack=[];S.perms.find(x=>x.uid==='${br2}').counters.charge=3;0`);
  for(let i=0;i<3;i++)await h.add('Forest','library','p1');
  h.log('regard X=2 :',h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${br2}');poolAdd('p1','C','',3);openCheck(p.card,'p1','ability',p.uid,1);pick.x=2;pick.xs={};render();doStack();pick=null;return 'pile '+S.stack.length+', charge '+(p.counters.charge||0)})()`));
};
