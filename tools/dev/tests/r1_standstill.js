// Standstill : sacrifice, puis les adversaires du lanceur piochent 3 ; Stitcher's Graft : dégagement et détachement
module.exports=async(W,h)=>{
  const st=await h.add('Standstill','battlefield','p1');
  h.log('main p2 avant',h.js(`Z('p2','hand').length`));
  h.js(`emit({type:'cast',player:'p2',card:dbCard('Grizzly Bears')},compute(S).X);0`);
  h.js(`pushPending();let g_=0;while(S.stack.length&&g_++<20)resolveTop();0`);
  h.log('Standstill sur le champ',h.js(`S.perms.some(p=>p.uid==='${st}')`));
  h.log('main p1',h.js(`Z('p1','hand').length`));
};
