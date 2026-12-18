// Grove of the Burnwillows : capacité de mana avec effet « chaque adversaire gagne 1 PV » (605.3b)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];P_('p1').life=20;P_('p2').life=20;0`);
  const g=await h.add('Grove of the Burnwillows','battlefield','p1');
  const tap=i=>{h.js(`(()=>{const o=compute(S).X.objs['${g}'];for(const k of Object.keys(poolOf('p1')))delete poolOf('p1')[k];const p=S.perms.find(x=>x.uid==='${g}');p.tapped=false;doManaAb('${g}',${i},['G'],{});})()`);return h.js(`P_('p2').life+'/'+P_('p1').life`);};
  h.log('capacités de mana',h.js(`compute(S).X.objs['${g}'].abilities.filter(a=>a.kind==='mana').length`));
  h.log('{C} : PV adversaire/vous',tap(0));
  h.log('{R} ou {G} : PV adversaire/vous',tap(1));
};
