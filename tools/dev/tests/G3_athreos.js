// Athreos : la créature morte revient en main sauf si l'adversaire ciblé paie 3 points de vie.
module.exports=async(W,h)=>{
  await h.add('Athreos, God of Passage','battlefield','p1');
  for(const ans of ['notpaid','paid']){
    h.js(`S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';Z('p1','hand').length=0;Z('p1','graveyard').length=0;P_('p2').life=20;0`);
    const b=await h.add('Grizzly Bears','battlefield','p1');
    h.js(`removePerm('${b}','gy',compute(S).X);pushPending();0`);
    for(let g=0;g<6&&(h.js(`!!pick`)||h.js(`S.stack.length`));g++){
      if(!h.js(`!!pick`)){h.js(`resolveTop();0`);continue;}
      const q=h.js(`pick.qs?pick.qs[pick.i].q:'cible'`);h.log('question',q);
      if(q==='cible')h.js(`pick.sel={'0':['P:p2']};render();doStack();0`);else h.js(`answer('${ans}')`);}
    h.log(ans,'main',h.js(`Z('p1','hand').map(e=>e.card.name).join()`),'vie p2',h.js(`P_('p2').life`));
  }
};
