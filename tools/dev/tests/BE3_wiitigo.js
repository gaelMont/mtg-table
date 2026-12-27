// Wiitigo : +1 marqueur à ton entretien s'il a bloqué ou été bloqué depuis ton dernier entretien, sinon -1.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const w=await h.add('Wiitigo','battlefield','p1');const b=await h.add('Grizzly Bears','battlefield','p2');
  h.js(`S.perms.find(p=>p.uid==='${w}').counters={'+1/+1':6};0`);
  const n=()=>h.js(`S.perms.find(p=>p.uid==='${w}').counters['+1/+1']`);
  const upk=()=>{h.js(`S.active='p1';S.phase='upkeep';S.pending=[];enterStep0('upkeep');render();0`);
    h.js(`(()=>{const t=S.pending.filter(t=>t.srcUid==='${w}');S.pending=[];for(const x of t)S.pending.push(x);})();0`);
    let i=0;while(h.js(`S.stack.length||S.pending.length`)&&i++<4)h.js(`if(S.pending.length)pushPending();else resolveTop();0`);return n();};
  h.log('entretien 1 (rien) :',upk());
  h.js(`render();emit({type:'blocks',uid:'${b}',attacker:'${w}'},R.X);emit({type:'becomesBlocked',uid:'${w}'},R.X);S.pending=[];0`);
  h.log('après avoir été bloqué :',upk());
  h.log('entretien suivant sans combat :',upk());
  h.js(`render();emit({type:'blocks',uid:'${w}',attacker:'${b}'},R.X);S.pending=[];0`);
  h.log('après avoir bloqué :',upk());
  h.log('encore sans combat :',upk());
};
