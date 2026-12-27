// Spy Kit : la créature équipée a tous les noms de créature non légendaire (201.4)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];0`);await h.add('Grizzly Bears','library','p1');
  const a=await h.add('Elvish Mystic');
  const t=()=>h.js(`(()=>{const X=compute(S).X;const o=X.objs['${a}'];const c={controller:'p1'};return [match(o,{name:'Grizzly Bears'},X,c),match(o,{notName:'Grizzly Bears'},X,c),match(o,{namedCard:1},X,{controller:'p1',params:{chosenName:'Grizzly Bears'}}),match(o,{name:'Elvish Mystic'},X,c)].join(' ')})()`);
  h.log('sans Spy Kit',t());
  const k=await h.add('Spy Kit');h.js(`S.perms.find(p=>p.uid==='${k}').attachedTo='${a}';render();0`);
  h.log('équipée',t());
};
