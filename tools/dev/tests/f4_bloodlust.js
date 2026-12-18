// Blood Lust : +4/-X, X = min(4, endurance - 1), lu à la résolution (608.2b) ; valeur tgtStat + gate évalué
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';S.turn=3;0`);
  const cast=(tg)=>h.js(`const e=Z('p1','hand').find(x=>x.card.name==='Blood Lust');const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:e.card.name,text:e.card.oracle,card:e.card,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(e.card.spell,''),targets:${JSON.stringify([tg])},targets2:[]}],params:{},forced:false,thisAb:null});emit({type:'cast',player:'p1',card:e.card,stackUid:uid});pushPending();resolveTop();0`);
  const pt=u=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return o.p+'/'+o.t})()`);
  for(const n of ['Llanowar Elves','Grizzly Bears','Craw Wurm','Ironroot Treefolk','Wall of Stone']){
    const u=await h.add(n,'battlefield','p2');
    await h.add('Blood Lust','hand','p1');
    const b=pt(u);cast(u);
    h.log(n,b,'->',pt(u));
  }
};
