// Carpet of Flowers : au début de chaque phase principale, une seule fois par tour, X mana d'une couleur, X = Îles de l'adversaire ciblé (603.4, 106.4).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library','exile'])Z(p,z).length=0;P_(p).pool=[]});S.active='p1';S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};0`);
  await h.add('Carpet of Flowers','battlefield','p1');
  for(let i=0;i<3;i++)await h.add('Island','battlefield','p2');
  await h.add('Forest','battlefield','p2');
  const step=s=>{h.js(`emit({type:'step',step:'${s}',player:'p1'});pushPending();0`);
    h.log(' pile',h.js(`S.stack.length`));
    for(let i=0;i<4&&h.js(`S.stack.length`);i++){
      let g=0;while(h.js(`!!pick`)&&g++<10){const q=h.js(`pick.qs[pick.i]`);h.js(q.key==='may'?`answer('yes')`:/^mn:/.test(q.key)?`answer('U')`:q.opts?`answer([pick.qs[pick.i].opts[0][0]])`:`answer('yes')`);}
      if(h.js(`S.stack.length`))h.js(`resolveTop();0`);
      g=0;while(h.js(`!!pick`)&&g++<10){const q=h.js(`pick.qs[pick.i]`);h.js(q.key==='may'?`answer('yes')`:/^mn:/.test(q.key)?`answer('U')`:q.opts?`answer([pick.qs[pick.i].opts[0][0]])`:`answer('yes')`);}}
    h.log(' réserve',h.js(`poolText('p1')`));};
  h.log('main1');step('main1');
  h.log('main2 (déjà utilisé ce tour)');step('main2');
  h.js(`S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};P_('p1').pool=[];0`);
  h.log('autre tour, main2');step('main2');
};
