// Aladdin's Lamp : X fixé à l'activation, remplacement unique de la prochaine pioche (614.1a, 614.11).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const lamp=await h.add("Aladdin's Lamp",'battlefield','p1');
  for(const n of ['Plains','Island','Swamp','Mountain','Forest'])await h.add(n,'library','p1');
  const act=x=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${lamp}');const e=p.card.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:p.card.name,text:e.label,card:p.card,controller:'p1',src:p,srcUid:p.uid,perm:null,units:[{...unitOf(e,''),targets:[],targets2:[]}],params:{X:${x}},forced:false,thisAb:e});resolveTop();return S.emblems.length})()`);
  h.log('xMin', await h.js(`JSON.stringify(S.perms.find(x=>x.uid==='${lamp}').card.activations[0].xMin)`));
  h.log('effet cree', await act(3));
  const hand=()=>h.js(`Z('p1','hand').map(e=>e.card.name).join(',')`);
  const top=()=>h.js(`Z('p1','library').slice(0,5).map(e=>e.card.name).join(',')`);
  const drawIt=()=>{h.js(`(()=>{const e={label:'Pioche',actions:[{do:'draw',who:'you',n:1}],parts:[]};S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'Pioche',text:'Pioche',card:{name:'Pioche',types:[],abilities:[]},controller:'p1',src:null,srcUid:null,perm:null,units:[{...unitOf(e,''),targets:[],targets2:[]}],params:{},forced:false,thisAb:e});resolveTop();return 1})()`);
    for(let i=0;i<5&&h.js(`!!pick`);i++){h.js(`answer([pick.qs[pick.i].opts[0][0]])`);}};
  const nb=()=>h.js(`Z('p1','library').length`);
  h.log('avant', await top());
  const n0=await nb();
  drawIt();
  h.log('apres', await top(), 'main', await hand(), 'bib -', n0-await nb());
  h.log('effets restants', await h.js(`S.emblems.length`));
  drawIt();
  h.log('2e pioche normale, main', await h.js(`Z('p1','hand').length`));
};
