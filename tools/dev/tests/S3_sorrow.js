// Sorrow's Path : échange des blocages si chacune pourrait bloquer les attaquants de l'autre
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='block';0`);
  const land=await h.add("Sorrow's Path",'battlefield','p1');
  const a1=await h.add('Hill Giant','battlefield','p1'),a2=await h.add('Siege Mastodon','battlefield','p1'),f=await h.add('Serra Angel','battlefield','p1');
  const b1=await h.add('Gray Ogre','battlefield','p2'),b2=await h.add('Craw Wurm','battlefield','p2'),fb=await h.add('Air Elemental','battlefield','p2');
  const run=(x,y)=>{h.js(`const p=S.perms.find(q=>q.uid==='${land}');p.tapped=false;S.perms.forEach(q=>q.damage=0);render();openCheck(null,null,'ability','${land}',0);pick.sel={'0':['${x}','${y}']};render();doStack();0`);h.js(`let g=0;while((S.pending.length||S.stack.length)&&!pick&&g++<6){if(S.pending.length)pushPending();else resolveTop();}render();0`);};
  h.js(`ensureCombat();S.combat.attackers={'${a1}':'p2','${a2}':'p2','${f}':'p2'};S.combat.blockers={'${b1}':'${a1}','${b2}':'${a2}','${fb}':'${f}'};S.combat.blocked={'${a1}':true,'${a2}':true,'${f}':true};S.combat.declaredB=true;render();0`);
  const st=()=>h.js(`Object.entries(S.combat.blockers).map(([b,a])=>R.X.objs[b].name+' > '+R.X.objs[a].name).sort().join(' ; ')`);
  run(b1,b2);h.log(st());
  run(b1,fb);h.log('avec vol',st());
  h.log('terrain : blessures p1',h.js(`P_('p1').life`));
};
