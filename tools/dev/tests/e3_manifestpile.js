// Jeskai Infiltrator : exile la créature et la carte du dessus, puis manifeste les deux (701.40a) ; sans lui sur le champ de bataille, seule la carte du dessus (400.7)
module.exports=async(W,h)=>{
  const setup=async(withJ)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='combat';for(const p of S.players){Z(p.id,'library').length=0;}0`);
    const j=withJ?await h.add('Jeskai Infiltrator','battlefield','p1'):null;
    await h.add('Grizzly Bears','library','p1');
    await h.add('Forest','library','p1');
    return j;
  };
  const fire=(j)=>h.js(`(()=>{const ab=(window.__ab??=S.perms.find(p=>p.card.name==='Jeskai Infiltrator')?.card.abilities.find(a=>a.kind==='triggered'))||window.__ab;const uid=${JSON.stringify(j)};S.pending.push({uid:'t'+(S.nextId++),srcUid:uid||'gone',controller:'p1',ab,ev:{type:'damage'},src:{controller:'p1',colors:['U'],types:['Creature'],name:'Jeskai Infiltrator',uid:uid||'gone',kws:[]},sel:[]});pushPending();resolveTop();return 0})()`);
  const st=()=>h.js(`(()=>{const X=compute(S).X;const fd=S.perms.filter(p=>p.faceDown);return 'face cachée '+fd.length+' ; 2/2 '+fd.filter(p=>X.objs[p.uid].p===2&&X.objs[p.uid].t===2).length+' ; Infiltrator sur le champ '+S.perms.filter(p=>!p.faceDown&&p.card.name==='Jeskai Infiltrator').length+' ; bibliothèque '+Z('p1','library').length+' ; exil '+Z('p1','exile').length})()`);
  let j=await setup(true);
  h.log('avant',await st());
  await fire(j);
  h.log('après le déclencheur',await st());
  j=await setup(false);
  await fire(j);
  h.log('sans Infiltrator (quitté avant)',await st());
};
