// Stormchaser Chimera : regard 1, révèle le dessus, +X/+0 (X = valeur de mana).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';S.players[0].zones.library=[];0`);
  const c=await h.add('Stormchaser Chimera','battlefield','p1');
  await h.add('Colossal Dreadmaw','library','p1');
  h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${c}');const a=p.card.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:a.label,card:p.card,controller:'p1',src:p.card,srcUid:p.uid,perm:null,units:[{...unitOf(a,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();})();0`);
  for(let g=0;g<3&&h.js(`!!pick`);g++){h.log(' ? regard');h.js(`answer([])`);}
  h.log('F/E',h.js(`(()=>{const o=compute(S).X.objs['${c}'];return o.p+'/'+o.t})()`),'biblio',h.js(`Z('p1','library').length`));
};
