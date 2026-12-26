// Angel of Destiny : gain de PV sur blessures de combat ; les joueurs attaqués par la source perdent (508.6, 104.3e)
module.exports=async(W,h)=>{
  const run=()=>h.js(`let g=0;while((S.pending.length||S.stack.length)&&!pick&&g++<12){if(S.pending.length)pushPending();else resolveTop();}0`);
  h.js(`S.perms.length=0;S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};0`);
  const a=await h.add('Angel of Destiny','battlefield','p1');
  h.js(`dmgBatch={};const X=compute(S).X;dealDmg(X.objs['${a}'],'P:p2',2,true,X);flushBatch(X);0`);run();
  h.log('PV après 2 blessures de combat',h.js(`P_('p1').life+' / '+P_('p2').life`));
  const end=()=>{h.js(`S.active='p1';S.phase='end';emit({type:'step',step:'end',player:'p1'});0`);run();return h.js(`S.players.map(p=>p.id+(p.lost?' perdu':' en jeu')).join(', ')`);};
  h.js(`P_('p1').life=60;0`);h.log('sans attaque',end());
  h.js(`S.ts.atkPlOf={'${a}':['p2']};P_('p1').life=54;0`);h.log('54 PV',end());
  h.js(`P_('p1').life=55;0`);h.log('55 PV, p2 attaqué',end());
};
