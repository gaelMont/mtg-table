// « Ne se dégage pas tant que tu contrôles la source » (Tidebinder Mage, 502.3, 611.2b)
module.exports=async(W,h)=>{
  const g=await h.add('Grizzly Bears','battlefield','p2');
  const enter=async()=>{const t=await h.add('Tidebinder Mage','battlefield','p1');
    h.js(`S.pending=[];S.stack=[];emit({type:'etb',uid:'${t}'});pushPending();0`);
    for(let i=0;i<3&&h.js(`!!pick`);i++)h.js(`answer(pick.qs[pick.i].a?pick.qs[pick.i].a[0][0]:pick.qs[pick.i].opts[0][0])`);
    h.js(`resolveTop();render();0`);return t;};
  const untap=()=>{h.js(`S.active='p2';S.phase='untap';S.stack=[];S.pending=[];enterStep('untap');render();0`);return h.js(`S.perms.find(p=>p.uid==='${g}').tapped`);};
  const t=await enter();
  h.log('engagée par l\'arrivée :',h.js(`S.perms.find(p=>p.uid==='${g}').tapped`));
  h.log('reste engagée au dégagement 1 :',untap());
  h.log('reste engagée au dégagement 2 :',untap());
  h.js(`removePerm('${t}','gy',compute(S).X);render();0`);
  h.log('après le départ de la source, encore engagée :',untap());
};
