// Delina : le joueur, planeswalker ou bataille attaqué par le jeton est choisi à sa création (508.4).
module.exports=async(W,h)=>{
  const run=async(label,pw,pick)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;pick=null;S.active='p1';S.phase='main1';S.combat=null;d20=()=>${label==='relance'?17:5};0`);
    const d=await h.add('Delina, Wild Mage','battlefield','p1');
    await h.add('Grizzly Bears','battlefield','p1');
    if(pw)await h.add('Jace Beleren','battlefield','p2');
    h.js(`S.phase='attack';ensureCombat();S.combat.attackers['${d}']='p2';emit({type:'attacks',uid:'${d}',defender:'p2'},compute(S).X);pushPending();render();0`);
    h.js(`if(pick&&pick.mode==='check'){const b=S.perms.find(p=>p.card.name==='Grizzly Bears');pick.sel={'0':[b.uid]};render();doStack();}0`);
    h.js(`if(S.stack.length)resolveTop();render();loopStep('loopgo',{});render();0`);
    const toks=()=>h.js(`S.perms.filter(p=>p.card.token).map(p=>{const v=S.combat.attackers[p.uid];return v?(v.startsWith('W:')?'planeswalker':v):'-'}).join(' ')`);
    if(pick){
      h.log(label,'| choix proposés',h.js(`document.querySelectorAll('[data-act="loopput"]').length`),'| jetons avant choix',h.js(`S.perms.filter(p=>p.card.token).length`));
      h.js(`const w=S.perms.find(p=>p.card.name==='Jace Beleren');loopStep('loopput',{id:'${pick}'==='pw'?'W:'+w.uid:'p2'});render();0`);
    }
    h.log(label,'| d20',h.js(`S.loop?S.loop.last:'fin'`),'| jetons attaquent',toks(),'| relance possible',h.js(`!!(S.loop&&S.loop.again)`));
  };
  await run('seul défenseur',false,null);
  await run('planeswalker',true,'pw');
  await run('relance',true,'p2');
};
