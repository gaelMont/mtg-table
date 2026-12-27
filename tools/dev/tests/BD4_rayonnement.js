// Rayonnement : la cible et chaque autre permanent qui partage une couleur avec elle (cartes Radiance)
module.exports=async(W,h)=>{
  h.js(`S.perms=[];S.stack=[];S.players.forEach(p=>{Z(p.id,'hand').length=0;Z(p.id,'graveyard').length=0;});0`);
  const g1=await h.add('Grizzly Bears'),g2=await h.add('Grizzly Bears','battlefield','p2'),r=await h.add('Hill Giant');
  const cast=async(n,t,ans)=>{const id=await h.add(n,'hand');h.js(`openCheck(locate('${id}').e.card,'p1','cast',null,null,'${id}');pick.sel={'0':['${t}']};pick.force=true;pick.x=1;render();doStack();resolveTop();for(let i=0;i<3&&pick&&pick.qs;i++){const A={};pick.qs.forEach(q=>A[q.key]='${ans||'R'}');pick=null;resolveTop(A);}pick=null;R=compute(S);0`);};
  const etat=()=>h.js(`(()=>{const X=compute(S).X;return ['${g1}','${g2}','${r}'].map(u=>{const o=X.objs[u];if(!o)return'mort';const p=S.perms.find(q=>q.uid===u);return o.p+'/'+o.t+(p.tapped?' T':'')+' '+(p.damage||0)+' '+o.abilities.map(a=>a.name||'').join('')}).join(' | ')})()`);
  h.js(`S.perms.forEach(p=>p.tapped=true);0`);
  await cast('Rally the Righteous',g1);h.log('Rally :',etat());
  await cast('Surge of Zeal',g2);h.log('Surge :',etat());
  await cast('Incite Hysteria',r);h.log('Incite :',etat());
  await cast('Wojek Siren',g1);h.log('Siren :',etat());
  await cast('Cleansing Beam',g2);h.log('Beam :',etat());
  await cast('Brightflame',r);h.log('Brightflame :',etat());
  await cast('Bathe in Light',r,'W');h.log('Bathe :',etat());
  const em=await h.add('Wojek Embermage'),o=await h.add('Grizzly Bears','battlefield','p2'),o2=await h.add('Grizzly Bears');
  h.js(`R=compute(S);S.perms.find(p=>p.uid==='${em}').enteredTurn=-1;openCheck(null,null,'ability','${em}',0);pick.sel={'0':['${o}']};render();doStack();resolveTop();0`);h.log('Embermage :',h.js(`['${o}','${o2}'].map(u=>S.perms.find(q=>q.uid===u)?.damage||0).join()`));
  const e1=await h.add('Glorious Anthem'),e2=await h.add('Glorious Anthem','battlefield','p2'),e3=await h.add('Rhystic Study','battlefield','p2');
  await cast('Leave No Trace',e1);h.log('Leave No Trace : restent',h.js(`S.perms.filter(p=>p.card.types.includes('Enchantment')).map(p=>p.card.name).join()`));
};
