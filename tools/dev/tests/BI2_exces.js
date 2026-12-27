// Vikya (Ryu) : {Q}, excédent réellement infligé à une créature (120.10) ; mal d'invocation (302.6).
module.exports=async(W,h)=>{
  const reset=()=>h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];['p1','p2'].forEach(p=>{P_(p).life=40;for(const z of ['hand','graveyard','library'])Z(p,z).length=0});for(let i=0;i<5;i++)putCard('p1','library',{name:'Forest',types:['Land']});0`);
  for(const [n,walk] of [['Memnite',0],['Grizzly Bears',0],['Craw Wurm',0],['',1]]){
    await reset();const v=await h.add('Ryu, World Warrior','battlefield','p1');const t=walk?'P:p2':await h.add(n,'battlefield','p2');
    await h.jsa(`const c=clone(await dbCard('Ryu, World Warrior'));const act=c.activations[0];S.stack.push({uid:'a'+(S.nextId++),kind:'ability',name:c.name,text:act.label,controller:'p1',srcUid:'${v}',src:srcOfObj(compute(S).X.objs['${v}']),units:[{...unitOf(act,''),targets:['${t}'],targets2:[]}],params:{},forced:false});resolveTop();return 0`);
    h.log(n||'joueur','pioches',h.js(`Z('p1','hand').length`),'PV p2',h.js(`P_('p2').life`));
  }
  await reset();const v=await h.add('Ryu, World Warrior','battlefield','p1');
  for(const sick of [true,false])h.log('mal d\'invocation',sick,h.js(`const p=S.perms.find(x=>x.uid==='${v}');p.tapped=true;p.sick=${sick};p.enteredTurn=${sick}?S.turn:0;p.ctlSince={p1:${sick}?S.turn:0};const X=compute(S).X;String(xCheck({kind:'untapSelf'},0,{player:'p1',srcUid:'${v}',xs:{}},X).ok)`));
};
