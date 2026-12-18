// Szadek : ses blessures de combat à un joueur deviennent des marqueurs +1/+1 sur lui et une meule (614.1, 616.1).
module.exports=async(W,h)=>{
  const life=p=>h.js(`P_('${p}').life`),lib=p=>h.js(`Z('${p}','library').length`);
  const ctr=u=>h.js(`(S.perms.find(q=>q.uid==='${u}')||{counters:{}}).counters['+1/+1']||0`);
  const dmg=(src,tgt,n,c)=>{h.js(`{const X=compute(S).X;dmgBatch={};dealDmg(srcOfObj(X.objs['${src}']),'${tgt}',${n},${c},X);flushBatch(X);}0`);};
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='combat';P_('p1').life=20;P_('p2').life=20;0`);
  const sz=await h.add('Szadek, Lord of Secrets','battlefield','p1');
  for(let i=0;i<8;i++)await h.add('Plains','library','p2');
  const l0=lib('p2');
  dmg(sz,'P:p2',5,true);
  h.log('combat 5 : PV p2',life('p2'),'marqueurs',ctr(sz),'meule',l0-lib('p2'));
  dmg(sz,'P:p2',2,false);
  h.log('hors combat 2 : PV p2',life('p2'),'marqueurs',ctr(sz));
  dmg(sz,'P:p1',1,true);
  h.log('combat vers soi : PV p1',life('p1'),'marqueurs',ctr(sz));
  const bear=await h.add('Grizzly Bears','battlefield','p2');
  dmg(sz,bear,3,true);
  h.log('combat vers créature : dégâts',h.js(`(S.perms.find(q=>q.uid==='${bear}')||{}).damage||0`),'marqueurs',ctr(sz));
};
