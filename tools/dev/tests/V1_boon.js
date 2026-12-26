// Sacred Boon : prévient les 3 prochaines blessures, puis un marqueur +0/+1 par blessure prévenue à la prochaine étape de fin (615.7, 603.7).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.delayed=[];S.active='p1';S.phase='main1';0`);
  const a=await h.add('Grizzly Bears','battlefield','p1');const b=await h.add('Hill Giant','battlefield','p2');await h.add('Sacred Boon','hand','p1');
  h.js(`const c=Z('p1','hand').find(x=>x.card.name==='Sacred Boon').card;runActions(c.spell.actions,{controller:'p1',srcUid:null,name:c.name,params:{},remembered:[]},compute(S).X,['${a}'],{},'boon');0`);
  const hit=n=>h.js(`(()=>{const X=compute(S).X;dealDmg(X.objs['${b}'],'${a}',${n},false,X);return S.perms.find(p=>p.uid==='${a}').damage||0;})()`);
  h.log('2 blessures, subies :',hit(2));h.log('2 blessures, subies :',hit(2));
  h.log(h.js(`(()=>{S.phase='end';fireDelayed('end');while(S.pending.length||S.stack.length){if(S.pending.length){break;}resolveTop();}return S.pending.length+' capacité différée';})()`));
  h.js(`(()=>{const t=S.pending.shift();if(t){runActions(t.ab.do,{controller:t.controller,srcUid:t.srcUid,name:t.srcName,params:{...(t.params||{})},remembered:t.remembered},compute(S).X,[],{},'dl');}})()`);
  h.log(h.js(`(()=>{const p=S.perms.find(q=>q.uid==='${a}');const o=compute(S).X.objs['${a}'];return 'marqueurs '+(p.counters['+0/+1']||0)+', '+o.p+'/'+o.t;})()`));
};
