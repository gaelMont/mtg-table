// Pyre of Heroes : créature de même type, valeur de mana +1 (changelin inclus, type différent exclu).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';Z('p1','library').length=0;0`);
  const py=await h.add('Pyre of Heroes');const elf=await h.add('Llanowar Elves');
  for(const n of ['Elvish Visionary','Grizzly Bears','Woodland Changeling','Elvish Archdruid','Elvish Mystic'])await h.add(n,'library');
  h.js(`S.players.find(p=>p.id==='p1').pool={W:0,U:0,B:0,R:0,G:2,C:0};openCheck(null,null,'ability','${py}',0);pick.xs=[['${elf}']];render();doStack();0`);
  h.js(`resolveTop();0`);
  h.log('choix',h.js(`pick?pick.qs[pick.i].opts.map(o=>o[1]).sort().join(','):'-'`));
  h.js(`if(pick)answer([pick.qs[pick.i].opts.find(o=>o[1]==='Elvish Visionary')[0]]);render();0`);
  h.log('champ',h.js(`S.perms.map(p=>p.card.name).sort().join(',')`),'engagé',h.js(`S.perms.find(p=>p.uid==='${py}').tapped`));
};
