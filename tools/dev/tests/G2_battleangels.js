// Battle Angels of Tyr : trois conditions « plus que chaque autre joueur », évaluées à la résolution (608.2c).
module.exports=async(W,h)=>{
  const run=async(label,setup)=>{h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='attack';S.combat=null;for(const q of S.players)q.life=20;Z('p1','hand').length=0;Z('p2','hand').length=0;0`);
    const a=await h.add('Battle Angels of Tyr','battlefield','p1');await setup();
    h.js(`for(const p of S.perms)p.sick=false;atkSel={'${a}':'p2'};declareAttackers(true);pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();S.phase='block';blkSel={};declareBlockers(true);S.phase='damage';dealDamage(true);pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
    h.log(label,h.js(`'main p1='+Z('p1','hand').length+' trésors='+S.perms.filter(p=>p.controller==='p1'&&p.card.name==='Treasure').length+' vie p1='+P_('p1').life+' vie p2='+P_('p2').life`));};
  await run('égalité :',async()=>{h.js(`P_('p1').life=16;0`);});
  await run('p2 devant en tout :',async()=>{await h.add('Grizzly Bears','hand','p2');await h.add('Forest','battlefield','p2');h.js(`P_('p2').life=40;0`);});
  await run('p2 devant en cartes seulement :',async()=>{await h.add('Grizzly Bears','hand','p2');h.js(`P_('p2').life=10;0`);});
};
