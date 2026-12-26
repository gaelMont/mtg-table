// The Gitrog, Ravenous Ride : seule une créature qui l'a sellé ce tour-ci peut être sacrifiée (702.171c).
module.exports=async(W,h)=>{
  const run=async(label,saddle)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.ts=null;S.active='p1';S.phase='combat';for(const p of S.players){Z(p.id,'library').length=0;Z(p.id,'hand').length=0;Z(p.id,'graveyard').length=0;}0`);
    const g=await h.add('The Gitrog, Ravenous Ride','battlefield','p1');await h.add('Grizzly Bears','battlefield','p1');const hg=await h.add('Hill Giant','battlefield','p1');
    for(const n of ['Forest','Island','Swamp'])await h.add(n,'hand','p1');for(let i=0;i<5;i++)await h.add('Mountain','library','p1');
    if(saddle)h.js(`payXCosts({player:'p1',srcUid:'${g}',xs:[['${hg}']],act:{extra:[{kind:'crew',n:1,saddle:1}]},card:{},kind:'act'},compute(S).X);0`);
    h.js(`S.stack=[];S.pending=[];const X=compute(S).X;emit({type:'damage',uid:'${g}',src:X.objs['${g}'],target:'P:p2',toPlayer:'p2',toCreature:false,combat:true,n:6},X);pushPending();resolveTop();0`);
    let n=0;while(h.js(`!!(pick&&pick.qs)`)&&n++<6){h.log(' question :',h.js(`pick.qs[pick.i].q.slice(0,70)`));h.js(`const q=pick.qs[pick.i];answer(q.pickN?q.opts.slice(0,q.pickN).map(o=>o[0]):'yes');0`);}
    h.log(label,h.js(`'BF '+S.perms.map(q=>q.card.name+(q.tapped&&q.card.types.includes('Land')?' (engagé)':'')).sort().join(',')+' | main '+Z('p1','hand').length+' | cim. '+Z('p1','graveyard').map(e=>e.card.name).join(',')`));
  };
  await run('sellé par le Géant :',true);
  await run('non sellé :',false);
};
