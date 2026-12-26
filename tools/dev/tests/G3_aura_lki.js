// Auratouched Mage : Aura attachée s'il reste ; en main (dernière information connue) s'il est parti.
module.exports=async(W,h)=>{
  for(const gone of [false,true]){
    h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='main1';Z('p1','library').length=0;Z('p1','hand').length=0;0`);
    await h.add('Pacifism','library','p1');await h.add('Spreading Seas','library','p1');
    const m=await h.add('Auratouched Mage','battlefield','p1');
    h.js(`emit({type:'etb',uid:'${m}'},compute(S).X);pushPending();0`);
    if(gone)h.js(`removePerm('${m}','gy',compute(S).X);0`);
    h.js(`resolveTop();0`);
    for(let g=0;g<4&&h.js(`!!pick`);g++){h.log('choix',h.js(`pick.qs[pick.i].opts.map(o=>o[1]).join()`));h.js(`answer([pick.qs[pick.i].opts[0][0]])`);}
    h.log(gone?'parti':'présent','champ',h.js(`S.perms.map(p=>p.card.name+(p.attachedTo===('${m}')?' (attachée)':'')).join()`),'| main',h.js(`Z('p1','hand').map(e=>e.card.name).join()`));
  }
};
