// Mots-clés de prévention accordés (Subdue, General's Kabuto, Dovin) : remplacements de blessures (615.1).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.loop=null;S.active='p1';S.phase='main1';0`);
  const A=await h.add('Grizzly Bears','battlefield','p1'),B=await h.add('Grizzly Bears','battlefield','p2');
  const hit=(src,tgt,combat)=>h.js(`{const X=compute(S).X;dmgBatch={};dealDmg(srcOfObj(X.objs['${src}']),'${tgt}',2,${combat},X);flushBatch(X);}const q=S.perms.find(x=>x.uid==='${tgt}');0`);
  const dm=u=>h.js(`S.perms.find(x=>x.uid==='${u}').damage||0`);
  const cast=async(n,pid,tg)=>{await h.add(n,'hand',pid);h.js(`const e=Z('${pid}','hand').find(x=>x.card.name===${JSON.stringify(n)});takeCard(e.id);const c=e.card;S.stack.push({uid:'s_${n.length}',kind:'spell',name:c.name,text:c.oracle,card:c,controller:'${pid}',src:e,srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:['${tg}'],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop({});0`);};
  h.log('A avant Subdue : blessures de combat de A sur B',(hit(A,B,true),dm(B)));
  h.js(`S.perms.find(x=>x.uid==='${B}').damage=0;0`);
  await cast('Subdue','p1',A).catch(e=>h.log('err',e.message));
  h.log('mots-cles de A',h.js(`(compute(S).X.objs['${A}'].abilities||[]).filter(a=>a.kind==='replacement').length+' remplacement(s)'`));
  hit(A,B,true);h.log('A sous Subdue, combat sur B :',dm(B),'(prevenu)');
  hit(A,B,false);h.log('A sous Subdue, hors combat sur B :',dm(B),'(non prevenu)');
  const d=await h.jsa(`const c=await dbCard('Dovin, Hand of Control');registerCard(c);return c.activations[0].parts.filter(p=>p.op==='addAbility'&&p.ability.kind==='replacement').length`);
  h.log('Dovin : remplacements accordes',d,'(a et par la cible, sans restriction au combat)');
};
