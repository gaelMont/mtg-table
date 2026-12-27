// Forge Anew : {0} pour la première capacité d'équipement de chacun de tes tours (118.9), timing d'éphémère pendant ton tour
module.exports=async(W,h)=>{
  await h.add('Forge Anew','battlefield','p1');
  const sw=await h.add('Short Sword','battlefield','p1');
  const bear=await h.add('Grizzly Bears','battlefield','p1');
  const bear2=await h.add('Grizzly Bears','battlefield','p1');
  h.js(`S.active='p1';S.phase='upkeep';S.stack=[];S.pools&&(S.pools.p1={});0`);
  const info=()=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${sw}');const act=p.card.activations[0];pick={mode:'ability',card:p.card,player:'p1',srcUid:p.uid,act,sel:{}};const t=timing(p.card,'p1','ability',act,p.uid);const c=costOf(pick);pick=null;return 'timing '+(t.ok?'ok':'non')+', coût '+(c||'{0}')})()`);
  const equip=(to,pay)=>h.js(`(()=>{const p=S.perms.find(x=>x.uid==='${sw}');openCheck(p.card,'p1','ability',p.uid,0);pick.sel={'0':['${to}']};pick.eqPay=${!!pay};render();doStack();if(S.stack.length)resolveTop();pick=null;return S.perms.find(x=>x.uid==='${sw}').attachedTo==='${to}'?'attaché':'non attaché'})()`);
  h.log('entretien, 1re activation :',info());
  h.log(' ->',equip(bear,false));
  h.log('2e activation :',info());
  h.log(' ->',equip(bear2,false));
  h.js(`S.turn++;S.ts.actv=[];S.phase='main1';S.active='p2';render();0`);
  h.log('tour adverse :',info());
  h.js(`S.turn++;S.ts.actv=[];S.active='p1';render();0`);
  h.js(`poolAdd('p1','C','',1);0`);
  h.log('normal choisi :',equip(bear2,true));
  h.log('après une activation payée :',info());
  h.log('activations équipement :',h.js(`S.ts.actv.filter(x=>x.eq).length`));
};
