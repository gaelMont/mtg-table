// The Mindskinner : blessures aux adversaires prévenues, chaque adversaire meule autant.
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.active='p1';S.phase='main1';0`);
  const m=await h.add('The Mindskinner','battlefield','p1');
  const b=await h.add('Grizzly Bears','battlefield','p1');const o=await h.add('Grizzly Bears','battlefield','p2');
  for(let i=0;i<20;i++){await h.add('Swamp','library','p2');await h.add('Swamp','library','p1');}
  const st=()=>h.js(`['p1','p2'].map(p=>p+' pv '+P_(p).life+' cim '+Z(p,'graveyard').length).join(' | ')`);
  const hit=(src,t,n)=>h.js(`(()=>{const X=compute(S).X;dealDmg(X.objs['${src}'],'${t}',${n},false,X);return 0})()`);
  h.log('avant',st());
  hit(b,'P:p2',2);h.log('2 blessures à l\'adversaire',st());
  hit(b,'P:p1',1);h.log('1 à soi-même',st());
  hit(o,'P:p1',1);h.log('1 d\'une source adverse',st());
  hit(b,o,1);h.log('1 à une créature adverse : marquées',h.js(`S.perms.find(p=>p.uid==='${o}').damage||0`),st());
};
