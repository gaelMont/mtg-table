// Hunted Nightmare : l'adversaire ciblé choisit sa créature et pose le marqueur contact mortel ; sans créature, rien
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.emblems=[];S.active='p1';S.phase='main1';S.turn=3;0`);
  const a=await h.add('Grizzly Bears','battlefield','p2');const b=await h.add('Llanowar Elves','battlefield','p2');
  await h.add('Grizzly Bears','battlefield','p1');
  const etb=async()=>{const u=await h.add('Hunted Nightmare');return h.js(`(()=>{emit({type:'etb',uid:'${u}'},compute(S).X);let g=0;const seen=[];while((S.pending.length||S.stack.length||pick)&&g++<10){if(pick&&pick.mode==='choice'){const A={};for(const q of pick.qs){seen.push(q.q+' '+q.opts.map(o=>o[1]));A[q.key]=[q.opts[q.opts.length-1][0]];}const d=pick.done;pick=null;d?d(A):resolveTop(A);continue;}if(S.pending.length){pushPending();continue;}resolveTop();}render();return seen.join(' | ')})()`);};
  const st=()=>h.js(`S.perms.filter(p=>p.counters.Deathtouch).map(p=>pname(p.controller||'?')+':'+p.card.name+' '+(JSON.stringify(compute(S).X.objs[p.uid]).includes('Deathtouch'))).join(', ')||'aucun'`);
  h.log('choix :',await etb());h.log('marqueur :',st());
  h.js(`S.perms=S.perms.filter(p=>!['${a}','${b}'].includes(p.uid));0`);
  h.log('sans créature :',await etb()||'aucune question','| marqueurs :',st());
};
