// Rishadan Footpad : chaque adversaire paie ou désigne en ordre APNAP, puis sacrifice simultané (101.4, 118.12a).
module.exports=async(W,h)=>{
  const run=async(label,pay)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.effects=[];S.active='p1';S.phase='main1';if(!S.players.some(p=>p.id==='p3'))S.players.push({...clone(S.players[1]),id:'p3',name:'Troisième'});0`);
    await h.add('Blood Artist','battlefield','p1');
    for(const [n,p] of [['Hill Giant','p2'],['Craw Wurm','p2'],['Air Elemental','p3'],['Savannah Lions','p3'],['Island','p2'],['Island','p2'],['Island','p3'],['Island','p3']])await h.add(n,'battlefield',p);
    const id=await h.add('Rishadan Footpad','battlefield','p1');
    h.js(`S.pending=[];emit({type:'etb',uid:'${id}'},compute(S).X);pushPending();resolveTop();0`);
    for(let i=0;i<8&&h.js(`!!pick`);i++){h.log(' question',h.js(`pick.qs[pick.i].q.split(' : ').pop().slice(0,60)`),'| sur le champ',h.js(`S.perms.length`));h.js(`const Q=pick.qs[pick.i];if(Q.opts)answer(Q.opts.slice(0,Q.pickN).map(o=>o[0]));else answer(Q.a.some(o=>o[0]==='paid')?(${JSON.stringify(pay)}.includes(Q.q.includes('Troisième')?'p3':'p2')?'paid':'notpaid'):Q.a[0][0]);0`);}
    h.log(label,h.js(`S.perms.map(p=>p.owner+':'+p.card.name+(p.tapped?' (engagé)':'')).join(', ')`));
  };
  await run('personne ne paie :',[]);
  await run('p2 paie :',['p2']);
  await run('les deux paient :',['p2','p3']);
};
