// Agitator Ant : chaque joueur peut mettre deux marqueurs +1/+1 sur une créature qu'il contrôle, puis elles sont provoquées (701.15).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];pick=null;S.active='p1';S.phase='end';0`);
  await h.add('Agitator Ant','battlefield','p1');
  const a=await h.add('Grizzly Bears','battlefield','p1');
  const b=await h.add('Hill Giant','battlefield','p2');
  const c=await h.add('Grizzly Bears','battlefield','p2');
  const st=()=>h.js(`['${a}','${b}','${c}'].map(u=>{const p=S.perms.find(x=>x.uid===u);return (p.counters['+1/+1']||0)+'/'+(Object.keys(p.goadedBy||{}).join('+')||'-')}).join(' ')`);
  h.log(' avant :',await st());
  h.js(`emit({type:'step',step:'end',player:'p1'});pushPending();0`);
  for(let i=0;i<8&&(h.js(`S.stack.length`)||h.js(`!!pick`));i++){
    if(h.js(`S.stack.length`))h.js(`resolveTop();0`);
    while(h.js(`!!pick`)){const q=h.js(`pick.qs[pick.i]`);h.log(' q :',q.key.replace(/\d+/g,'N'));
      h.js(q.key==='may'?`answer('yes')`:q.key.endsWith(':p2')?`answer(['${b}'])`:`answer(['${a}'])`);}
  }
  h.log(' apres (marqueurs/provocateur) :',await st());
};
