// Dust (conséquence) : « n'importe quel nombre » de créatures ayant des marqueurs -1/-1 (601.2c).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const ids=[];for(let i=0;i<23;i++)ids.push(await h.add('Grizzly Bears','battlefield','p2'));
  h.js(`for(const p of S.perms.slice(0,22))p.counters['-1/-1']=1;0`);
  const g=await h.add('Grind','graveyard','p1');
  h.js(`render();openCheck(locate('${g}').e.card,'p1','cast',null,null,'${g}',1);0`);
  h.log('face',h.js(`pick&&pick.card.name`),'| cibles max',h.js(`pickUnits(pick)[0].maxT`),'| min',h.js(`pickUnits(pick)[0].minT`));
};
