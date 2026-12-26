// Cibles « avec des noms différents » (Behold the Sinister Six!, 201.2, 601.2c)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.turn=3;0`);
  const a=await h.add('Grizzly Bears','graveyard','p1'),b=await h.add('Grizzly Bears','graveyard','p1'),c=await h.add('Serra Angel','graveyard','p1');
  const s=await h.add('Behold the Sinister Six!','hand','p1');
  const why=ids=>h.js(`const sp=dbCardSync;0`.replace(/.*/,`tcWhy({diffNames:1},${JSON.stringify(ids.map(i=>'Z:'+i))},[],[],compute(S).X)`));
  h.log('doublon refusé :',why([a,b]));h.log('noms différents :',JSON.stringify(why([a,c])));
  h.js(`openCheck(Z('p1','hand').find(e=>e.id==='${s}').card,'p1','cast',null,null,'${s}');pick.sel={'0':['Z:${a}','Z:${c}']};render();doStack();resolveTop();0`);
  h.log('champ de bataille :',h.js(`S.perms.map(p=>p.card.name).sort().join(', ')`),'; cimetière :',h.js(`Z('p1','graveyard').map(e=>e.card.name).sort().join(', ')`));
};
