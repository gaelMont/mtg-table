// Sin Prodder : un adversaire peut faire mettre la carte révélée au cimetière (blessures = valeur de mana), sinon elle va en main (701.20).
module.exports=async(W,h)=>{
  const setup=async()=>{h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];for(const z of ['hand','graveyard','library'])Z('p1',z).length=0;P_('p2').life=20;S.active='p1';0`);
    await h.add('Plains','library','p1');await h.add('Hill Giant','library','p1');await h.add('Sin Prodder','battlefield','p1');};
  const up=()=>{h.js(`emit({type:'step',step:'upkeep',player:'p1'});pushPending();resolveTop();0`);};
  const st=()=>h.js(`'main '+Z('p1','hand').map(e=>e.card.name).join(',')+' ; cim '+Z('p1','graveyard').map(e=>e.card.name).join(',')+' ; PV p2 '+P_('p2').life`);
  for(const rep of ['n','y']){
    await setup();up();
    let g=0;while(h.js(`!!pick`)&&g++<5){const q=h.js(`pick.qs[pick.i]`);h.js(`answer(${JSON.stringify(q.opts?[q.opts[rep==='y'?0:1][0]]:'yes')})`);}
    h.log(rep==='y'?'accepte':'refuse',await st());
  }
};
