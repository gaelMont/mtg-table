// Veiling Oddity : dernier marqueur temps retiré en exil, les créatures ne peuvent pas être bloquées ce tour-ci
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.active='p1';S.phase='upkeep';0`);
  const a=await h.add('Grizzly Bears','battlefield','p1');
  const o=await h.add('Veiling Oddity','exile','p1');
  h.js(`const e=Z('p1','exile')[0];e.suspended=true;e.time=2;0`);
  const tick=()=>h.js(`S.pending=[];runActions([{do:'suspendTick',id:'${o}'}],{controller:'p1',srcUid:null,name:'t',params:{}},compute(S).X,[],{},'x'+Math.round(performance.now()*1000));S.pending.map(t=>t.srcName).join(' ; ')`);
  h.log('1er retrait :',tick()||'rien');
  h.log('dernier :',tick());
  h.js(`S.pending=S.pending.filter(t=>t.srcName.includes('dernier')===false);pushPending();resolveTop();0`);
  const b=await h.add('Grizzly Bears','battlefield','p2');const c=await h.add('Grizzly Bears','battlefield','p1');
  const bl=(x)=>h.js(`const X=compute(S).X;canBlock(S.perms.find(p=>p.uid==='${b}'),X.objs['${b}'],X.objs['${x}'],X).length>0`);
  h.log('bloqueur refusé : présente',bl(a),'arrivée après',bl(c));
};
