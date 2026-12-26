// Willowdusk : le plus grand des PV gagnés ou perdus ce tour-ci (608.2h)
module.exports=async(W,h)=>{
  const w=await h.add('Willowdusk, Essence Seer','battlefield','p1');const b=await h.add('Grizzly Bears','battlefield','p1');
  for(const [g,l] of [[5,2],[1,4],[0,0]]){
    h.js(`S.ts.lifeGained={p1:${g}};S.ts.lifeLost={p1:${l}};S.perms.find(p=>p.uid==='${b}').counters={};const a=S.perms.find(p=>p.uid==='${w}').card.activations[0];S.stack.push({uid:'s'+(S.nextId++),kind:'ability',name:'W',text:a.label,controller:'p1',srcUid:'${w}',perm:null,units:[{...unitOf(a,''),targets:['${b}'],targets2:[]}],params:{},forced:false,thisAb:null});resolveTop();0`);
    h.log('gagnés',g,'perdus',l,'->',h.js(`S.perms.find(p=>p.uid==='${b}').counters['+1/+1']||0`));
  }
};
