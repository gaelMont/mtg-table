// Fortune, Loyal Steed : attaque sellée, puis à la fin du combat exil et retour de Fortune et d'une créature qui l'a sellée (702.171c, 603.7).
module.exports=async(W,h)=>{
  const run=async(label,{gone,token,stolen}={})=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.loop=null;S.ts=null;pick=null;S.active='p1';S.phase='attack';for(const p of S.players){Z(p.id,'library').length=0;Z(p.id,'hand').length=0;Z(p.id,'graveyard').length=0;Z(p.id,'exile').length=0;}0`);
    const f=await h.add('Fortune, Loyal Steed','battlefield','p1');const g=await h.add('Hill Giant','battlefield','p1');await h.add('Grizzly Bears','battlefield','p1');
    h.js(`S.stack=[];S.pending=[];payXCosts({player:'p1',srcUid:'${f}',xs:[['${g}']],act:{extra:[{kind:'crew',n:1,saddle:1}]},card:{},kind:'act'},compute(S).X);S.perms.find(p=>p.uid==='${f}').saddledTurn=S.turn;0`);
    if(token)h.js(`S.perms.find(p=>p.uid==='${g}').card={...S.perms.find(p=>p.uid==='${g}').card,token:true};0`);
    h.js(`const X=compute(S).X;emit({type:'attacks',uid:'${f}',player:'p1',defender:'p2'},X);pushPending();resolveTop();0`);
    if(gone)h.js(`removePerm('${f}','gy',compute(S).X);0`);
    if(stolen)h.js(`S.perms.find(p=>p.uid==='${g}').controller='p2';0`);
    h.js(`S.phase='ecombat';fireDelayed('ecombat');pushPending();resolveTop();0`);
    let n=0;while(h.js(`!!(pick&&pick.qs)`)&&n++<5){h.log(' question :',h.js(`pick.qs[pick.i].q.slice(0,90)+' ['+pick.qs[pick.i].opts.map(o=>o[1]).join(',')+']'`));h.js(`const q=pick.qs[pick.i];answer(q.opts.slice(0,1).map(o=>o[0]));0`);}
    h.log(label,h.js(`'BF '+S.perms.map(p=>p.card.name+(p.tapped?' (engagé)':'')+(p.uid==='${f}'||p.uid==='${g}'?' ancien':'')+(p.controller!=='p1'?' p2':'')).sort().join(',')+' | cim. '+Z('p1','graveyard').map(e=>e.card.name).join(',')+' | exil '+Z('p1','exile').map(e=>e.card.name).join(',')`));
  };
  await run('normal :');
  await run('Fortune partie :',{gone:1});
  await run('selleur jeton :',{token:1});
  await run('selleur contrôlé par p2 :',{stolen:1});
};
