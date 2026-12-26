// Doubler le total de PV (Beacon of Immortality, 701.10d) ; Batwing Brume : mana dépensé
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.turn=3;P_('p2').life=13;0`);
  const s=await h.add('Beacon of Immortality','hand','p1');
  const lib=h.js(`Z('p1','library').length`);
  h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${s}').card,'p1','cast',null,null,'${s}');pick.sel={'0':['P:p2']};render();doStack();resolveTop();0`);
  h.log('PV p2 :',h.js(`P_('p2').life`),'; bibliothèque +',h.js(`Z('p1','library').length`)-lib);
  for(const col of [['W'],['B'],['W','B']]){
    h.js(`S.perms=[];S.stack=[];S.effects=[];S.emblems=[];S.fx=[];S.reps=[];P_('p1').life=20;P_('p2').life=20;S.combat={attackers:{}};0`);
    for(let i=0;i<2;i++){const c=await h.add('Grizzly Bears','battlefield','p2');h.js(`S.perms.find(p=>p.uid==='${c}').attacking=true;S.combat.attackers['${c}']='P:p1';0`);}
    const b=await h.add('Batwing Brume','hand','p1');
    h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${b}').card,'p1','cast',null,null,'${b}');render();doStack();S.stack[S.stack.length-1].colorsSpent=${JSON.stringify(col)};resolveTop();0`);
    h.log(col.join(''),': PV p1',h.js(`P_('p1').life`),'p2',h.js(`P_('p2').life`),'; brouillard',h.js(`/Brouillard/.test(JSON.stringify([S.effects,S.emblems,S.fx,S.reps]))`));
  }
};
