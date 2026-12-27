// Crawlspace : au plus deux attaquants contre toi (planeswalkers non comptés) ; la provocation s'y plie (508.1c, 508.1d).
module.exports=async(W,h)=>{
  h.js(`pick=null;S.perms=[];S.stack=[];S.pending=[];S.effects=[];S.emblems=[];S.active='p1';S.phase='attack';for(const p of S.players)p.lost=p.id!=='p1'&&p.id!=='p2';render();0`);
  await h.add('Crawlspace','battlefield','p2');
  const A=[];for(let i=0;i<3;i++)A.push(await h.add('Grizzly Bears','battlefield','p1'));
  const w=await h.add('Jace Beleren','battlefield','p2');
  h.js(`for(const p of S.perms)p.sick=false;0`);
  const iss=(lab,sel)=>h.log(lab,':',h.js(`(()=>{atkSel=${JSON.stringify(sel)};const L=attackIssues(compute(S).X);atkSel={};return L.length?L.map(s=>s.replace(/:.*\\(/,' (')).join(' ; '):'légal'})()`));
  iss('deux sur toi',{[A[0]]:'p2',[A[1]]:'p2'});
  iss('trois sur toi',{[A[0]]:'p2',[A[1]]:'p2',[A[2]]:'p2'});
  iss('deux + planeswalker',{[A[0]]:'p2',[A[1]]:'p2',[A[2]]:'W:'+w});
  h.js(`S.perms=S.perms.filter(p=>p.uid!=='${w}');for(const p of S.perms)if(p.card.name==='Grizzly Bears')p.goadedBy={p2:1};0`);
  iss('provoquées, deux attaquent',{[A[0]]:'p2',[A[1]]:'p2'});
  iss('provoquées, une seule attaque',{[A[0]]:'p2'});
};
