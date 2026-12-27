// Court of Ambition : défausse ou perte de vie, seuils doublés pour le monarque, coût jamais payé en partie (118.3).
module.exports=async(W,h)=>{
  const c=await h.add('Court of Ambition');
  for(const [mon,paie] of [[false,true],[true,true],[false,false],[true,false]]){
    h.js(`S.stack=[];S.pending=[];S.active='p1';S.phase='upkeep';S.monarch=${mon?"'p1'":"'p2'"};for(const p of S.players){p.life=40;Z(p.id,'hand').length=0;Z(p.id,'graveyard').length=0;}0`);
    await h.add('Shock','hand','p2');await h.add('Grizzly Bears','hand','p2');
    h.js(`emit({type:'step',step:'upkeep',player:'p1'},compute(S).X);pushPending();resolveTop();0`);
    // p2 paie en défaussant le nombre exact ; les autres ne choisissent rien
    for(let i=0;i<4&&h.js('!!pick');i++){const q=h.js(`pick.qs[pick.i].key.split(':').pop()`);h.log('choix',q,h.js('pick.qs[pick.i].pickN'));
      if(q==='p2'&&paie){if(mon){h.js(`answer([pick.qs[pick.i].opts[0][0]]);0`);h.log('refus partiel',h.js('!!pick'));}h.js(`answer(pick.qs[pick.i].opts.slice(0,pick.qs[pick.i].pickN).map(o=>o[0]));0`);}else h.js(`answer([]);0`);}
    h.log(mon?'monarque':'non monarque',paie?'paie':'refuse','PV',h.js(`S.players.map(p=>p.life).join(',')`),'mains',h.js(`S.players.map(p=>Z(p.id,'hand').length).join(',')`));
  }
};
