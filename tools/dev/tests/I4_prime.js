// Zimone : fin de tour, nombre premier de terrains et un terrain arrivé ce tour-ci : Primo avec autant de marqueurs (603.4).
module.exports=async(W,h)=>{
  const run=async(lands,entered)=>{
    h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.ts={};0`);
    await h.add('Zimone, All-Questioning','battlefield','p1');
    let f;for(let i=0;i<lands;i++)f=await h.add('Forest','battlefield','p1');
    if(entered)h.js(`emit({type:'etb',uid:'${f}'},compute(S).X);0`);
    h.js(`S.active='p1';S.pending=[];emit({type:'step',step:'end',player:'p1'});pushPending();0`);
    const n=h.js(`S.stack.length`);
    h.js(`for(let i=0;i<5&&(S.stack.length||S.pending.length);i++){pushPending();if(S.stack.length)resolveTop();}0`);
    h.log(lands,'terrains, arrivé ce tour-ci',entered,': capacité',n,'Primo',h.js(`JSON.stringify(S.perms.filter(p=>p.card.name==='Primo, the Indivisible').map(p=>p.counters['+1/+1']||0))`));
  };
  await run(1,true);await run(3,true);await run(4,true);await run(5,true);await run(5,false);
};
