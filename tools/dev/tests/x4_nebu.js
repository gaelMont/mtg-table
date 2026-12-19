// Nebuchadnezzar : X cartes révélées au hasard, défausse de celles portant le nom choisi (X >= taille de main : déterministe).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const n=await h.add('Nebuchadnezzar','battlefield','p1');
  for(const c of ['Lightning Bolt','Lightning Bolt','Grizzly Bears','Forest'])await h.add(c,'hand','p2');
  h.log('couverture', await h.jsa(`return (await dbCard('Nebuchadnezzar')).cov`));
  const run=(X,name)=>{
    h.js(`const p=S.perms.find(x=>x.uid==='${n}');const e=p.card.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'N',text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:['P:p2'],targets2:[]}],params:{X:${X}},forced:false,thisAb:null});0`);
    h.js(`resolveTop({'nm:0.0':${JSON.stringify(name)}});0`);};
  const hand=()=>h.js(`Z('p2','hand').map(e=>e.card.name).sort().join(',')`);
  h.log('main avant',await hand());
  run(4,'Lightning Bolt');
  h.log('main après X=4, nom Lightning Bolt',await hand());
  h.log('cimetière',await h.js(`Z('p2','graveyard').map(e=>e.card.name).join(',')`));
  run(0,'Grizzly Bears');
  h.log('main après X=0 (rien révélé)',await hand());
};
