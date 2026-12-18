// Reciprocate : cible une créature qui a infligé des blessures à son contrôleur ce tour (dmgToCtl), puis l'exile.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p2';S.phase='combat';S.ts={...(S.ts||{}),dmgFrom:{}};0`);
  const a=await h.add('Grizzly Bears','battlefield','p2');
  const b=await h.add('Llanowar Elves','battlefield','p2');
  h.js(`{const X=compute(S).X;dmgBatch={};dealDmg(srcOfObj(X.objs['${a}']),'P:p1',2,false,X);flushBatch(X);}0`);
  const legal=u=>h.js(`(()=>{const X=compute(S).X;const c=dbCardSync?0:0;return 0})()`);
  const ok=await h.jsa(`const c=clone(await dbCard('Reciprocate'));const X=compute(S).X;const f=c.spell.target;const src={controller:'p1',name:'Reciprocate',uid:'zz'};return ['${a}','${b}'].map(u=>legalAny(u,f,src,X).ok).join(',')`);
  h.log('cibles légales (blessé / non blessé)',ok);
  const r=await h.jsa(`const c=clone(await dbCard('Reciprocate'));const e={card:c,id:'zr',controller:'p1'};const uid='s'+(S.nextId++);S.stack.push({uid,kind:'spell',name:c.name,text:c.oracle,card:c,controller:'p1',src:e,srcUid:null,perm:null,units:[{...unitOf(c.spell,''),targets:['${a}'],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();return Z('p2','exile').map(e=>e.card.name).join(',')+'|'+S.perms.map(p=>p.card.name).join(',')`);
  h.log('exil | champ',r);
};
