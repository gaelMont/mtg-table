// Melek : lancer un éphémère/rituel depuis la bibliothèque le copie (603.2, 707.10) ; depuis la main, pas de copie
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';P_('p1').life=20;P_('p2').life=20;0`);
  await h.jsa(`const c=clone(await dbCard('Melek, Izzet Paragon'));cardToBattlefield({card:c,owner:'p1'},'p1');render();return 1`);
  for(let i=0;i<3;i++)await h.add('Mountain','battlefield','p1');
  const bolt=await h.add('Lightning Bolt','library','p1');
  const b2=await h.add('Lightning Bolt','hand','p1');
  const st=()=>h.js(`S.stack.map(x=>x.name+(x.copy?'(copie)':'')).join(',')`);
  const cast=id=>h.js(`const l=locate('${id}');openCheck(l.e.card,'p1','cast',null,null,'${id}');pick.sel={'0':['P:p2']};doStack();pushPending();0`);
  cast(bolt);
  h.log('depuis la bibliothèque, pile :',st());
  h.js(`resolveTop({});0`);h.log('après le déclencheur, PV p2 :',h.js(`P_('p2').life`),'pile :',st());
  h.js(`resolveTop({});0`);h.log('après la copie, PV p2 :',h.js(`P_('p2').life`),'pile :',st());
  h.js(`resolveTop({});0`);h.log('après le sort, PV p2 :',h.js(`P_('p2').life`),'pile :',st()||'vide');
  cast(b2);
  h.log('depuis la main, pile :',st());
};
