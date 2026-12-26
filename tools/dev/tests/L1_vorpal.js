// Vorpal Sword : la capacité accordée à l'épée fait perdre la partie au joueur blessé au combat par la créature équipée.
module.exports=async(W,h)=>{
  for(const on of [false,true]){
    h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{p.lost=false;p.life=40});0`);
    const b=await h.add('Grizzly Bears','battlefield','p1');const s=await h.add('Vorpal Sword','battlefield','p1');
    h.js(`S.perms.find(p=>p.uid==='${s}').attachedTo='${b}';render();0`);
    if(on)h.js(`openCheck(null,null,'ability','${s}',1);pick.autopay=false;render();doStack();resolveTop();render();pick=null;0`);
    h.js(`S.phase='attack';S.perms.forEach(p=>{p.sick=false;p.enteredTurn=0});atkSel={'${b}':'p2'};declareAttackers(true);pushPending();for(let i=0;i<5&&S.stack.length;i++)resolveTop();0`);
    h.js(`S.phase='block';blkSel={};declareBlockers(true);S.phase='damage';dealDamage(true);0`);
    h.js(`pushPending();for(let k=0;k<5&&S.stack.length;k++)resolveTop();render();0`);
    h.log('activée',on,'| PV p2',h.js(`P_('p2').life`),'| perdu',h.js(`!!P_('p2').lost`),'| deathtouch',h.js(`hasKw(compute(S).X.objs['${b}'],'Deathtouch')`),'| force',h.js(`compute(S).X.objs['${b}'].p`));
  }
};
