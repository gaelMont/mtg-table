// Knight of New Alara : +1/+1 par couleur sur les AUTRES créatures multicolores que l'on contrôle (613.4c, 105.2)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.pending=[];S.active='p1';S.phase='main1';0`);
  const pt=(u)=>h.js(`(()=>{const o=compute(S).X.objs['${u}'];return o?o.p+'/'+o.t:'mort'})()`);
  const k=await h.add('Knight of New Alara','battlefield','p1');
  const g=await h.add('Grizzly Bears','battlefield','p1');
  const m=await h.add('Mystic Snake','battlefield','p1');
  const t=await h.add('Sprouting Thrinax','battlefield','p1');
  const o=await h.add('Mystic Snake','battlefield','p2');
  h.log('chevalier (soi-même, exclu)',pt(k));
  h.log('mono (Grizzly Bears)',pt(g));
  h.log('2 couleurs (Mystic Snake 2/2)',pt(m));
  h.log('3 couleurs (Sprouting Thrinax 3/3)',pt(t));
  h.log('adversaire (Mystic Snake)',pt(o));
  h.js(`S.perms=S.perms.filter(p=>p.uid!=='${k}');0`);
  h.log('sans le chevalier',pt(m),pt(t));
};
