// Delina : l'exil à la fin du combat est une capacité du jeton, donc copiable (707.9a)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.loop=null;pick=null;S.active='p1';S.phase='main1';S.combat=null;d20=()=>5;0`);
  const d=await h.add('Delina, Wild Mage','battlefield','p1');await h.add('Grizzly Bears','battlefield','p1');
  h.js(`S.phase='attack';ensureCombat();S.combat.attackers['${d}']='p2';emit({type:'attacks',uid:'${d}',defender:'p2'},compute(S).X);pushPending();render();0`);
  h.js(`if(pick&&pick.mode==='check'){const b=S.perms.find(p=>p.card.name==='Grizzly Bears');pick.sel={'0':[b.uid]};render();doStack();}0`);
  h.js(`if(S.stack.length)resolveTop();render();loopStep('loopgo',{});render();0`);
  const n=()=>h.js(`S.perms.filter(p=>p.card.token).length`);
  h.js(`const t=S.perms.find(p=>p.card.token);const c=copyCardOf(t.uid,compute(S).X);c.token=true;addPerm(c,'p1',{});render();0`);
  h.log('jetons',n(),'| retardés',h.js(`S.delayed.length`));
  h.js(`enterStep('ecombat');let g=0;while((S.pending.length||S.stack.length)&&!pick&&g++<8){if(S.pending.length)pushPending();else resolveTop();}render();0`);
  h.log('après la fin du combat',n());
};
