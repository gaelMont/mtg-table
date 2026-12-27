// Fraying Line : à chaque entretien, le joueur actif paie {2} et marque une de ses créatures, sinon exil des créatures sans corde (118.12, 608.2c).
module.exports=async(W,h)=>{
  const setup=async()=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.loop=null;S.ts=null;pick=null;S.active='p2';S.phase='upkeep';for(const p of S.players){Z(p.id,'library').length=0;Z(p.id,'hand').length=0;Z(p.id,'graveyard').length=0;Z(p.id,'exile').length=0;}0`);
    const l=await h.add('Fraying Line','battlefield','p1');
    const a=await h.add('Grizzly Bears','battlefield','p1');const b=await h.add('Hill Giant','battlefield','p2');await h.add('Gray Ogre','battlefield','p2');
    for(let i=0;i<2;i++)await h.add('Mountain','battlefield','p2');
    h.js(`S.perms.find(p=>p.uid==='${a}').counters.rope=1;0`);
    return{l,a,b};
  };
  const run=async(label,pay,gone)=>{
    const {l}=await setup();
    h.js(`emit({type:'step',step:'upkeep',player:'p2'},compute(S).X);pushPending();0`);
    if(gone)h.js(`removePerm('${l}','gy',compute(S).X);0`);
    h.js(`resolveTop();0`);
    let n=0;while(h.js(`!!(pick&&pick.qs)`)&&n++<8){h.log(' question :',h.js(`pick.qs[pick.i].q.replace(/\\{[^}]*\\}/g,'$&').slice(0,90)`));h.js(`const q=pick.qs[pick.i];const v=q.opts||q.a;if(q.pickN)answer([v[v.length-1][0]]);else if(v.some(o=>o[0]==='paid'))answer('${pay?'paid':'notpaid'}');else answer(v[0][0]);0`);}
    h.log(label,h.js(`S.perms.filter(p=>!p.card.types.includes('Land')).map(p=>p.card.name+'('+(p.counters.rope||0)+')').sort().join(',')+' | terrains engagés '+S.perms.filter(p=>p.tapped).length+' | exil '+S.players.flatMap(p=>Z(p.id,'exile').map(e=>e.card.name)).sort().join(',')`));
  };
  await run('paie :',true);
  await run('ne paie pas :',false);
  await run('Line partie, ne paie pas :',false,true);
};
