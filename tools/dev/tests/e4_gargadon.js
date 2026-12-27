// Greater Gargadon : depuis l'exil, suspendue seulement, sacrifier un artefact/créature/terrain retire un marqueur temps (702.62).
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];Z('p1','exile').length=0;0`);
  const id=await h.add('Greater Gargadon','exile','p1');
  const land=await h.add('Forest','battlefield','p1');
  const open=()=>{h.js(`const l=locate('${id}');S.active='p1';S.phase='main1';openCheck(l.e.card,'p1','zact',null,0,'${id}');pick.xs={0:['${land}']};render();0`);return h.js(`pick.valid?'valide':'refusée'`);};
  h.log('A non suspendue :',open());h.js(`pick=null;0`);
  h.js(`const e=locate('${id}').e;e.suspended=true;e.time=3;0`);
  h.log('B suspendue (3) :',open());
  h.js(`doStack();0`);
  h.js(`resolveTop();0`);
  h.log(' marqueurs temps :',h.js(`locate('${id}').e.time`),'| terrain sacrifié :',h.js(`S.perms.filter(p=>p.card.name==='Forest').length===0`));
  h.js(`const e=locate('${id}').e;e.time=1;0`);
  await h.add('Forest','battlefield','p1');
  const land2=h.js(`S.perms.find(p=>p.card.name==='Forest').uid`);
  h.js(`const l=locate('${id}');openCheck(l.e.card,'p1','zact',null,0,'${id}');pick.xs={0:['${land2}']};render();doStack();resolveTop();0`);
  h.log('C dernier marqueur : temps',h.js(`locate('${id}').e.time`),'| déclenchement de lancement',h.js(`String(S.pending.concat(S.stack).some(t=>(t.ab?.do||[]).some(a=>a.do==='lastTimeCast'&&a.susp)))`));h.js(`S.pending=[];S.stack=[];0`);
  h.js(`const e=locate('${id}').e;e.suspended=false;delete e.suspendReady;e.time=2;0`);
  await h.add('Forest','battlefield','p1');
  h.log('D carte exilée non suspendue :',open());
};
