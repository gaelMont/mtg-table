// Fblthp, the Lost : pioche 1 carte à l'arrivée, 2 si elle vient de TA bibliothèque ; mélangée dans la bibliothèque si un sort la cible.
module.exports=async(W,h)=>{
  const hand=()=>h.js(`Z('p1','hand').length`);
  const run=async(from,pid)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.players.forEach(p=>{Z(p.id,'library').length=0;Z(p.id,'hand').length=0});0`);
    for(let i=0;i<4;i++)await h.add('Plains','library','p1');
    const id=await h.add('Fblthp, the Lost',from,pid);
    h.js(`(()=>{const l=takeCard(${JSON.stringify(id)});cardToBattlefield(l.e,'p1');pushPending();for(let i=0;i<4&&S.stack.length;i++)resolveTop();})()`);
    h.log(' cartes en main :',await hand(),'; sur le champ :',h.js(`S.perms.filter(p=>p.card.name==='Fblthp, the Lost').length`));
  };
  h.log('A depuis la main');await run('hand','p1');
  h.log('B depuis ta bibliothèque');await run('library','p1');
  h.log('C depuis la bibliothèque adverse');await run('library','p2');
};
