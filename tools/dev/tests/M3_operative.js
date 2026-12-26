// Undercover Operative : marqueur bouclier seulement si la créature copiée est à toi (707.9).
module.exports=async(W,h)=>{
  for(const pid of ['p1','p2']){
    h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';Z('p1','hand').length=0;0`);
    const b=await h.add('Grizzly Bears','battlefield',pid);
    const id=await h.add('Undercover Operative','hand','p1');
    h.js(`const l=locate('${id}');openCheck(l.e.card,'p1','cast',null,null,'${id}');pick.pay={ok:true};doStack();resolveTop();0`);
    h.js(`if(pick){answer(['${b}']);}0`);
    h.log('copie chez',pid,':',h.js(`render(),(()=>{const p=S.perms.find(x=>x.card.name==='Undercover Operative');return R.X.objs[p.uid].name+' bouclier '+(p.counters.shield||0)})()`));
  }
};
