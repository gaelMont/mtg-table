// Groundswell : « si un terrain est entré sous votre contrôle ce tour-ci » (landfall, tout terrain, joué ou non)
module.exports=async(W,h)=>{
  const cast=async(tgt)=>{h.js(`{const e=Z('p1','hand').find(x=>x.card.name==='Groundswell');Z('p1','hand').splice(Z('p1','hand').indexOf(e),1);const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:{...e,controller:'p1'},srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:['${tgt}'],targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();}0`);};
  const pt=u=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return o.p+'/'+o.t})()`);
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='main1';S.ts={lifeGained:{},attackers:0,drawn:{},spells:{}};['p1','p2'].forEach(p=>{for(const z of ['hand','graveyard','library'])Z(p,z).length=0});0`);
  reset();
  let b=await h.add('Grizzly Bears','battlefield','p1');await h.add('Groundswell','hand','p1');
  await cast(b);h.log('sans terrain : 2/2 devient',pt(b));
  reset();
  b=await h.add('Grizzly Bears','battlefield','p1');await h.add('Groundswell','hand','p1');
  await h.add('Forest','hand','p1');
  h.js(`{const e=Z('p1','hand').find(x=>x.card.name==='Forest');Z('p1','hand').splice(Z('p1','hand').indexOf(e),1);cardToBattlefield(e,'p1');emit({type:'etb',uid:S.perms[S.perms.length-1].uid});}0`);
  await cast(b);h.log('après un terrain : 2/2 devient',pt(b));
  reset();
  b=await h.add('Grizzly Bears','battlefield','p1');await h.add('Groundswell','hand','p1');
  h.js(`S.ts.landEnt={p2:true};0`);
  await cast(b);h.log('terrain de l\'adversaire seulement : devient',pt(b));
};
