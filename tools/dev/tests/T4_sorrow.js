// Sorrow's Path : attaquants partis du combat, seconde créature qui ne bloque plus rien, « bloque » une fois par bloqueur
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='block';0`);
  const land=await h.add("Sorrow's Path",'battlefield','p1');
  const a1=await h.add('Hill Giant','battlefield','p1'),a2=await h.add('Siege Mastodon','battlefield','p1');
  const b1=await h.add('Gray Ogre','battlefield','p2'),b2=await h.add('Craw Wurm','battlefield','p2');
  h.js(`ensureCombat();S.combat.attackers={'${a2}':'p2'};S.combat.blockers={'${b1}':'${a1}','${b2}':'${a2}'};S.combat.blocked={'${a1}':true,'${a2}':true};S.combat.declaredB=true;render();0`);
  h.js(`S.perms.find(p=>p.uid==='${b1}').card.abilities=[{kind:'triggered',text:'Quand bloque',on:{event:'blocks',who:'self'},do:[]}];render();openCheck(null,null,'ability','${land}',0);pick.sel={'0':['${b1}','${b2}']};render();doStack();0`);
  h.js(`let g=0;while((S.pending.length||S.stack.length)&&!pick&&!S.log.some(l=>/retirées du combat puis/.test(l))&&g++<6){if(S.pending.length)pushPending();else resolveTop();}render();0`);
  h.log(h.js(`Object.entries(S.combat.blockers).map(([b,a])=>R.X.objs[b].name+' > '+R.X.objs[a].name).join(' ; ')`));
  h.log('blocage redéclenché',h.js(`S.pending.filter(p=>p.ab.text==='Quand bloque').length+S.stack.filter(s=>/Quand bloque/.test(s.text||'')).length`));
};
