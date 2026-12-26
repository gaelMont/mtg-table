// Aeon Chronicler : suspension X (X >= 1) et pioche à chaque marqueur temps retiré en exil (702.62).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.players.forEach(p=>{for(const z of ['hand','graveyard','exile','library'])Z(p.id,z).length=0});S.active='p1';S.phase='main1';0`);
  for(let i=0;i<6;i++)await h.add('Grizzly Bears','library','p1');
  const c=await h.add('Aeon Chronicler','hand','p1');
  const hand=()=>h.js(`Z('p1','hand').length`);
  const open=()=>h.js(`S.manaPool&&0;openCheck(Z('p1','hand').find(e=>e.id==='${c}').card,'p1','special',null,0,'${c}');pick.autopay=false;render();0`);
  const why=()=>h.js(`(pick.res?.L||pick.L||[]).map(x=>x[1]).join(' ')+' '+(document.body.textContent.includes('X ne peut pas être inférieur')?'inférieur':'')`);
  open();h.js(`pick.x=0;render();0`);
  h.log('X=0 refusé :',h.js(`!pick.valid`),/inférieur/.test(why())?'(X minimum)':'');
  h.js(`pick.x=2;render();doStack();0`);
  h.log('X=2 : en exil',h.js(`Z('p1','exile').length`),'marqueurs',h.js(`Z('p1','exile')[0]?.time`),'main',hand());
  for(let k=0;k<2;k++){
    h.js(`S.pending.push({uid:'t'+(S.nextId++),srcUid:null,srcName:'suspension',controller:'p1',ab:{kind:'triggered',text:'suspension',do:[{do:'suspendTick',id:'${c}'}]},ev:{},src:{controller:'p1',colors:[],types:[],name:'x',uid:null,kws:[]},sel:[]});pushPending();resolveTop();0`);
    h.log('après retrait : marqueurs',h.js(`Z('p1','exile')[0]?.time`),'déclenchements',h.js(`S.pending.length+S.stack.length`));
    h.js(`if(S.pending.length)pushPending();0`);
    for(let g=0;g<4&&h.js(`S.stack.length`);g++)h.js(`resolveTop();0`);
    h.log('pioché : main',hand());
  }
};
