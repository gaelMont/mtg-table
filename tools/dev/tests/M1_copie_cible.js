// Vesuvan Duplimancy : sort ne ciblant qu'une seule créature ou un seul artefact que tu contrôles (copie non légendaire)
module.exports=async(W,h)=>{
  const reset=()=>h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';S.players.forEach(p=>{Z(p.id,'graveyard').length=0;Z(p.id,'hand').length=0;});render();0`);
  const run=()=>{for(let g=0;g<10&&h.js(`!!(S.pending.length||S.stack.length)`);g++)h.js(`if(S.pending.length)pushPending();else resolveTop();render();0`);};
  for(const [label,who,leave] of [['ma créature légendaire','p1',0],['créature adverse','p2',0],['cible partie avant résolution','p1',1]]){reset();
    await h.add('Vesuvan Duplimancy','battlefield','p1');const t=await h.add('Isamaru, Hound of Konda','battlefield',who);
    const id=await h.add('Giant Growth','hand','p1');h.js(`S.pending=[];openCheck(Z('p1','hand').find(e=>e.id==='${id}').card,'p1','cast',null,null,'${id}');pick.sel={0:['${t}']};render();doStack();0`);
    h.js(`if(S.pending.length)pushPending();render();0`);
    if(leave)h.js(`removePerm('${t}','gy',compute(S).X);render();0`);
    run();h.log(label,':',h.js(`S.perms.filter(p=>p.card.name.startsWith('Isamaru')).map(p=>(p.card.token?'jeton':'carte')+((compute(S).X.objs[p.uid].super||[]).includes('Legendary')?' légendaire':'')+' de '+p.controller).join(', ')||'aucun'`));}
};
