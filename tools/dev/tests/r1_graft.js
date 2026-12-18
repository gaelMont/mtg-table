module.exports=async(W,h)=>{
  const g=await h.add("Stitcher's Graft",'battlefield','p1');
  const a=await h.add('Grizzly Bears','battlefield','p1');
  const b=await h.add('Runeclaw Bear','battlefield','p1');
  h.js(`S.perms.find(p=>p.uid==='${g}').attachedTo='${a}';0`);
  h.js(`emit({type:'attacks',uid:'${a}'},compute(S).X);pushPending();let g_=0;while(S.stack.length&&g_++<20)resolveTop();0`);
  h.log('ne se dégage pas',h.js(`!!S.perms.find(p=>p.uid==='${a}').noUntapNext`));
  h.js(`S.stack.length=0;const so={srcUid:'${g}',controller:'p1',card:S.perms.find(p=>p.uid==='${g}').card};0`);
  h.js(`const p=S.perms.find(x=>x.uid==='${g}');p.attachedTo='${b}';emit({type:'unattached',uid:'${g}',from:'${a}'},compute(S).X);pushPending();let g_=0;while(S.stack.length&&g_++<20)resolveTop();0`);
  h.log('premier sacrifié',h.js(`!S.perms.some(p=>p.uid==='${a}')`));
};
