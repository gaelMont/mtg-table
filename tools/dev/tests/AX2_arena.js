// Arena of Glory : épuiser en coût de mana (701.43a, 701.43b), célérité pour chaque sort de créature payé (106.12), pas pour un autre sort.
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.wsp={};S.active='p1';S.phase='main1';for(const z of ['hand','library'])Z('p1',z).length=0;P_('p1').pool=[];0`);
  const a=await h.add('Arena of Glory','battlefield','p1'),m=await h.add('Mountain','battlefield','p1');
  const ix=u=>h.js(`manaAbs(R.X.objs['${u}']).map(x=>x.i)`);
  const st=()=>h.js(`const p=S.perms.find(x=>x.uid==='${a}');(p.tapped?'engagé':'dégagé')+(p.noUntapNext?'+épuisé':'')+' ; réserve '+JSON.stringify(poolOf('p1'))`);
  h.js(`render();doManaAb('${a}',${ix(a)[1]});0`);h.log('sans {R} :',st());
  h.js(`doManaAb('${m}',${ix(m)[0]});render();doManaAb('${a}',${ix(a)[1]});render();0`);h.log('avec {R} :',st());
  for(const n of ["Mons's Goblin Raiders",'Goblin Piker'])await h.add(n,'hand','p1');
    for(const n of ["Mons's Goblin Raiders",'Goblin Piker']){
    if(n==='Goblin Piker')await h.add('Mountain','battlefield','p1').then(u=>h.js(`render();doManaAb('${u}',${ix(u)[0]});0`));
    h.js(`const e=Z('p1','hand').find(e=>e.card.name===${JSON.stringify(n)});openCheck(e.card,'p1','cast',null,null,e.id);render();doStack();resolveTop();render();0`);
    h.log(n,'célérité',h.js(`(()=>{const p=S.perms.find(x=>x.card.name===${JSON.stringify(n)});return p?(R.X.objs[p.uid].kws||[]).includes('Haste')||R.X.objs[p.uid].abilities.some(x=>x.name==='Haste'):'absent'})()`));
  }
};
