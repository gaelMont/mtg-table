// « si un adversaire a perdu 2 points de vie ou plus ce tour-ci » (Bloodchief Ascension, 119.3, 603.4)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='end';S.turn=3;0`);
  const u=await h.add('Bloodchief Ascension','battlefield','p1');
  for(const n of [1,2]){
    h.js(`S.pending=[];S.stack=[];S.ts.lifeLost={p2:${n}};emit({type:'step',step:'end',player:'p2'},compute(S).X);0`);
    h.js(`let g=0;while((S.pending.length||S.stack.length)&&g++<5){if(S.pending.length){pushPending();continue;}resolveTop();if(pick&&pick.mode==='choice'){const A={};for(const q of pick.qs)A[q.key]=['yes'];pick=null;resolveTop(A);}}0`);
    h.log('PV perdus',n,': marqueurs quête',h.js(`S.perms.find(p=>p.uid==='${u}').counters.quest||0`));
  }
};
